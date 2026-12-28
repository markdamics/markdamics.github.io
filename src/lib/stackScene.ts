/**
 * The animation on the home page: a small app drawn in text characters.
 *
 * Three layers (screens, logic, data) assemble once. After that a request travels from the
 * button on the screen down to the data and back, again and again, and the chart updates.
 * Everything is drawn into a grid of characters, so later shapes cover earlier ones.
 */

/** How strongly a character is drawn. Each tone is a colour, see `readColors`. */
enum Tone {
  None,
  Dim,
  Mid,
  Strong,
  Accent,
}
enum Layer {
  Nothing = -1,
  Data,
  Logic,
  Screens,
}

type Point = [x: number, y: number];
type Point3 = [u: number, v: number, z: number];

const CELL_W = 6;
const CELL_H = 9;
const FONT = '"JetBrains Mono", ui-monospace, monospace';

/** Half width and half depth of a layer, and the distance between layers. */
const U = 145;
const V = 82;
const GAP = 122;
const LEVEL = [-GAP, 0, GAP];

/** Where the request enters (the button) and where it goes down to the data. */
const BUTTON: Point = [84, 56];
const EXIT: Point = [-92, 48];

const REQUESTS_START = 3.6;
const REQUEST_LENGTH = 5.6;
/** A moment where everything is built, shown when the visitor prefers less motion. */
const STILL_AT = 4;
const FRAME_MS = 28;

const mix = (a: number, b: number, f: number) => a + (b - a) * f;
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
/** Stable pseudo random number between 0 and 1. */
const noise = (i: number, j: number) => {
  const h = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
  return h - Math.floor(h);
};
const barLevel = (round: number, bar: number) => 0.3 + 0.7 * Math.abs(Math.sin(round * 2.4 + bar * 1.9 + 0.8));

/** Character grid with a camera that looks down on the layers from the side. */
class Grid {
  readonly cols: number;
  readonly rows: number;
  readonly chars: string[];
  readonly tones: Uint8Array;
  /** Below 1, only this share of the characters is drawn. Used to fade a layer in. */
  density = 1;

  private readonly cos: number;
  private readonly sin: number;
  private readonly lift: number;

  constructor(
    width: number,
    height: number,
    private readonly center: Point,
    readonly scale: number,
    angle: number,
    private readonly tilt: number,
  ) {
    this.cols = Math.ceil(width / CELL_W);
    this.rows = Math.ceil(height / CELL_H);
    this.chars = new Array<string>(this.cols * this.rows).fill('');
    this.tones = new Uint8Array(this.cols * this.rows);
    this.cos = Math.cos(angle);
    this.sin = Math.sin(angle);
    this.lift = Math.sqrt(1 - tilt * tilt);
  }

  /** Position on screen of a point on a layer. */
  project([u, v, z]: Point3): Point {
    return [
      this.center[0] + (u * this.cos - v * this.sin) * this.scale,
      this.center[1] + ((u * this.sin + v * this.cos) * this.tilt - z * this.lift) * this.scale,
    ];
  }

  put(x: number, y: number, char: string, tone: Tone) {
    const i = Math.floor(x / CELL_W);
    const j = Math.floor(y / CELL_H);
    if (i < 0 || j < 0 || i >= this.cols || j >= this.rows) return;
    if (this.density < 1 && noise(i, j) > this.density) return;
    this.chars[j * this.cols + i] = char;
    this.tones[j * this.cols + i] = tone;
  }

  /** Without a `char`, the line picks characters that follow its slope. */
  line(from: Point3, to: Point3, tone: Tone, char?: string) {
    const a = this.project(from);
    const b = this.project(to);
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const slope = Math.abs(dy) / (Math.abs(dx) + 0.001);
    const steep = slope > 2.6 ? '|' : slope > 1.5 ? (dx * dy > 0 ? '\\' : '/') : '';
    const count = Math.max(1, Math.ceil(Math.max(Math.abs(dx) / CELL_W, Math.abs(dy) / CELL_H) * 1.5));
    for (let n = 0; n <= count; n += 1) {
      const x = a[0] + (dx * n) / count;
      const y = a[1] + (dy * n) / count;
      const inCell = y / CELL_H - Math.floor(y / CELL_H);
      const flat = inCell < 0.34 ? "'" : inCell < 0.67 ? '-' : '.';
      this.put(x, y, char ?? (steep || flat), tone);
    }
  }

  outline(z: number, u1: number, v1: number, u2: number, v2: number, tone: Tone) {
    this.line([u1, v1, z], [u2, v1, z], tone);
    this.line([u2, v1, z], [u2, v2, z], tone);
    this.line([u2, v2, z], [u1, v2, z], tone);
    this.line([u1, v2, z], [u1, v1, z], tone);
  }

  /** Fills an area of a layer. An empty `char` clears what is behind it. */
  fill(z: number, u1: number, v1: number, u2: number, v2: number, char: string, tone: Tone) {
    const corners = [this.project([u1, v1, z]), this.project([u2, v1, z]), this.project([u2, v2, z]), this.project([u1, v2, z])];
    const xs = corners.map((p) => p[0] / CELL_W);
    const ys = corners.map((p) => p[1] / CELL_H);
    for (let j = Math.floor(Math.min(...ys)); j <= Math.ceil(Math.max(...ys)); j += 1) {
      for (let i = Math.floor(Math.min(...xs)); i <= Math.ceil(Math.max(...xs)); i += 1) {
        const px = (i + 0.5) * CELL_W;
        const py = (j + 0.5) * CELL_H;
        const x = (px - this.center[0]) / this.scale;
        const y = ((py - this.center[1]) / this.scale + z * this.lift) / this.tilt;
        const u = x * this.cos + y * this.sin;
        const v = -x * this.sin + y * this.cos;
        if (u >= u1 && u <= u2 && v >= v1 && v <= v2) this.put(px, py, char, tone);
      }
    }
  }

  ring(z: number, [u, v]: Point, radius: number) {
    if (radius <= 0) return;
    for (let n = 0; n < 72; n += 1) {
      const angle = (n / 72) * Math.PI * 2;
      const pu = u + Math.cos(angle) * radius;
      const pv = v + Math.sin(angle) * radius;
      if (Math.abs(pu) < U && Math.abs(pv) < V) this.put(...this.project([pu, pv, z]), '+', Tone.Accent);
    }
  }

  /** Dotted corner posts between two layers. */
  posts(low: number, high: number) {
    for (const [u, v] of [[-U, -V], [U, -V], [U, V], [-U, V]]) this.line([u, v, low], [u, v, high], Tone.Dim, ':');
  }
}

/** Where the request is, `q` seconds after it started. */
function requestAt(q: number): { layer: Layer; ball: Point3 | null } {
  const part = (from: number, to: number) => {
    const f = clamp01((q - from) / (to - from));
    return f * f * (3 - 2 * f);
  };
  const [data, logic, screens] = LEVEL;
  if (q < 0) return { layer: Layer.Nothing, ball: null };
  if (q < 0.5) return { layer: Layer.Screens, ball: null };
  if (q < 1.2) return { layer: Layer.Screens, ball: [...BUTTON, mix(screens, logic, part(0.5, 1.2))] };
  if (q < 2.1) {
    // From the button to the middle, then on to the exit.
    const f = part(1.2, 2.1) * 2;
    const ball: Point3 =
      f < 1
        ? [mix(BUTTON[0], 0, f), mix(BUTTON[1], 0, f), logic]
        : [mix(0, EXIT[0], f - 1), mix(0, EXIT[1], f - 1), logic];
    return { layer: Layer.Logic, ball };
  }
  if (q < 2.8) return { layer: Layer.Logic, ball: [...EXIT, mix(logic, data, part(2.1, 2.8))] };
  if (q < 3.4) return { layer: Layer.Data, ball: null };
  if (q < 3.9) return { layer: Layer.Data, ball: [...EXIT, mix(data, logic, part(3.4, 3.9))] };
  if (q < 4.4) {
    const f = part(3.9, 4.4);
    return { layer: Layer.Logic, ball: [mix(EXIT[0], BUTTON[0], f), mix(EXIT[1], BUTTON[1], f), logic] };
  }
  if (q < 4.8) return { layer: Layer.Logic, ball: [...BUTTON, mix(logic, screens, part(4.4, 4.8))] };
  return { layer: Layer.Screens, ball: null };
}

export class StackScene {
  private readonly reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  private readonly resizing: ResizeObserver;
  private readonly watching: IntersectionObserver;
  private readonly theming: MutationObserver;
  private frame = 0;
  private clock = 0;
  private last = 0;
  private visible = false;
  private destroyed = false;
  private turn = { now: 0, goal: 0 };
  private tilt = { now: 0, goal: 0 };
  private labels: string[] = [];

  constructor(
    private readonly host: HTMLElement,
    private readonly canvas: HTMLCanvasElement,
  ) {
    this.resizing = new ResizeObserver(() => this.draw());
    this.resizing.observe(host);
    // No work while the animation is scrolled out of view.
    this.watching = new IntersectionObserver((entries) => {
      this.visible = entries[entries.length - 1].isIntersecting;
      this.last = 0;
      this.tick();
    });
    this.watching.observe(host);
    // Redraw in the new colours when the theme changes.
    this.theming = new MutationObserver(() => this.draw());
    this.theming.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    host.addEventListener('pointermove', this.onMove);
    host.addEventListener('pointerleave', this.onLeave);
    host.addEventListener('click', this.onClick);
    this.reduced.addEventListener('change', this.onMotionChange);
    void document.fonts.ready.then(() => this.draw());
    if (this.reduced.matches) this.holdStill();
  }

  destroy() {
    this.destroyed = true;
    cancelAnimationFrame(this.frame);
    this.resizing.disconnect();
    this.watching.disconnect();
    this.theming.disconnect();
    this.host.removeEventListener('pointermove', this.onMove);
    this.host.removeEventListener('pointerleave', this.onLeave);
    this.host.removeEventListener('click', this.onClick);
    this.reduced.removeEventListener('change', this.onMotionChange);
  }

  /** Names of the layers, from bottom to top. */
  setLabels(labels: [data: string, logic: string, screens: string]) {
    this.labels = labels;
    this.draw();
  }

  /** Assembles the layers again from the start. */
  build() {
    if (this.reduced.matches) return this.holdStill();
    this.clock = 0;
    this.last = 0;
    this.tick();
  }

  private onMove = (event: PointerEvent) => {
    const box = this.host.getBoundingClientRect();
    this.turn.goal = ((event.clientX - box.left) / box.width - 0.5) * 0.5;
    this.tilt.goal = ((event.clientY - box.top) / box.height - 0.5) * 0.24;
  };

  private onLeave = () => {
    this.turn.goal = 0;
    this.tilt.goal = 0;
  };

  /** A click sends the next request right away. */
  private onClick = () => {
    if (this.reduced.matches || this.clock < REQUESTS_START) return;
    const round = Math.ceil((this.clock - REQUESTS_START) / REQUEST_LENGTH);
    this.clock = REQUESTS_START + round * REQUEST_LENGTH;
  };

  private onMotionChange = () => {
    if (this.reduced.matches) this.holdStill();
    else this.tick();
  };

  private holdStill() {
    this.clock = STILL_AT;
    this.turn.now = 0;
    this.tilt.now = 0;
    this.draw();
  }

  private tick() {
    if (this.frame || !this.visible || this.destroyed || this.reduced.matches) return;
    this.frame = requestAnimationFrame((now) => {
      this.frame = 0;
      const passed = Math.min(60, now - (this.last || now));
      if (passed >= FRAME_MS || !this.last) {
        this.last = now;
        this.clock += passed / 1000;
        this.turn.now += (this.turn.goal - this.turn.now) * 0.08;
        this.tilt.now += (this.tilt.goal - this.tilt.now) * 0.08;
        this.draw();
      }
      this.tick();
    });
  }

  private readColors() {
    const style = getComputedStyle(this.host);
    const token = (name: string) => style.getPropertyValue(name).trim();
    const light = document.documentElement.dataset.theme === 'light';
    return {
      label: token('--text-muted'),
      tones: [
        '',
        light ? token('--mist-300') : token('--mist-400'),
        light ? token('--mist-400') : token('--mist-200'),
        token('--text-strong'),
        token('--accent-solid'),
      ],
    };
  }

  private draw() {
    const width = this.host.offsetWidth;
    const height = this.host.offsetHeight;
    const context = this.canvas.getContext('2d');
    if (this.destroyed || !width || !height || !context) return;

    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const pixelWidth = Math.round(width * ratio);
    const pixelHeight = Math.round(height * ratio);
    if (this.canvas.width !== pixelWidth || this.canvas.height !== pixelHeight) {
      this.canvas.width = pixelWidth;
      this.canvas.height = pixelHeight;
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);

    const time = this.clock;
    const easeOut = (from: number, to: number) => 1 - Math.pow(1 - clamp01((time - from) / (to - from)), 3);
    const built = [easeOut(0.7, 1.5), easeOut(1.3, 2.1), easeOut(1.9, 2.7)];
    const drop = [50, 60, 60];
    const level = LEVEL.map((z, i) => z + (1 - built[i]) * drop[i]);

    const running = time - REQUESTS_START;
    const round = running > 0 ? Math.floor(running / REQUEST_LENGTH) : -1;
    const q = running > 0 ? running % REQUEST_LENGTH : -1;
    const { layer, ball } = requestAt(q);

    // Labels need room on the right, so on narrow screens the drawing is centred instead.
    const labelled = width > 420;
    const scale = Math.min(height / 402, (width * (labelled ? 0.68 : 0.9)) / 340);
    const sway = this.reduced.matches ? 0 : 0.16 * Math.sin(time * 0.4);
    const grid = new Grid(
      width,
      height,
      [width * (labelled ? 0.43 : 0.5), height / 2 + 12 * scale],
      scale,
      -0.52 + sway + this.turn.now,
      0.5 + this.tilt.now,
    );

    if (built[Layer.Data] > 0) this.drawData(grid, level[0], built[0], q);
    if (built[Layer.Logic] > 0) this.drawLogic(grid, level[0], level[1], built[1], ball);
    if (built[Layer.Screens] > 0) this.drawScreens(grid, level[1], level[2], built[2], ball, q, round);

    this.paint(context, grid, level, built, layer, labelled);
  }

  private drawBall(grid: Grid, ball: Point3) {
    const [u, v, z] = ball;
    const [data, logic, screens] = LEVEL;
    if (Math.abs(z) > 1) {
      grid.line([u, v, z > logic ? logic : data], [u, v, z > logic ? screens : logic], Tone.Accent, ':');
    }
    const [x, y] = grid.project(ball);
    grid.put(x - CELL_W, y, '[', Tone.Accent);
    grid.put(x, y, '#', Tone.Accent);
    grid.put(x + CELL_W, y, ']', Tone.Accent);
  }

  /** Bottom layer: rows of a table. The rows light up one by one when they are read. */
  private drawData(grid: Grid, z: number, density: number, q: number) {
    grid.density = density;
    grid.fill(z, -U, -V, U, V, '', Tone.None);
    grid.outline(z, -U, -V, U, V, Tone.Strong);
    const columns = [
      [-132, -70],
      [-48, 30],
      [52, 132],
    ];
    const reading = q >= 2.8 && q < 3.6 ? 3 - Math.min(3, Math.floor((q - 2.8) / 0.12)) : -1;
    for (let row = 0; row < 4; row += 1) {
      const v = -66 + row * 35;
      columns.forEach(([from, to], i) => {
        const filled = 0.55 + 0.45 * Math.abs(Math.sin(row * 2.1 + i * 1.7));
        const tone = row === reading ? Tone.Accent : i === 0 ? Tone.Mid : Tone.Dim;
        grid.fill(z, from, v, from + (to - from) * filled, v + 17, i === 0 ? '#' : '=', tone);
      });
    }
    if (q >= 2.8 && q < 3.5) grid.ring(z, EXIT, (q - 2.8) * 190);
    grid.density = 1;
  }

  /** Middle layer: services connected to a centre. */
  private drawLogic(grid: Grid, below: number, z: number, density: number, ball: Point3 | null) {
    grid.density = density;
    grid.posts(below, z);
    grid.density = 1;
    if (ball && ball[2] < -1) this.drawBall(grid, ball);

    grid.density = density;
    grid.fill(z, -U, -V, U, V, '', Tone.None);
    grid.outline(z, -U, -V, U, V, Tone.Strong);
    const nodes: Point[] = [BUTTON, EXIT, [-92, -46], [88, -46]];
    for (const [u, v] of nodes) grid.line([0, 0, z], [u, v, z], Tone.Mid);
    const drawNode = ([u, v]: Point, size: number, char: string) => {
      const active = ball !== null && Math.abs(ball[2]) < 1 && Math.hypot(ball[0] - u, ball[1] - v) < 30;
      const depth = size * 0.7;
      grid.fill(z, u - size, v - depth, u + size, v + depth, char, active ? Tone.Accent : Tone.Mid);
      grid.outline(z, u - size, v - depth, u + size, v + depth, active ? Tone.Accent : Tone.Strong);
    };
    for (const node of nodes) drawNode(node, 22, '');
    drawNode([0, 0], 32, '*');
    if (ball && Math.abs(ball[2]) <= 1) this.drawBall(grid, ball);
    grid.density = 1;
  }

  /** Top layer: an app window with a menu, a button and a chart. */
  private drawScreens(
    grid: Grid,
    below: number,
    z: number,
    density: number,
    ball: Point3 | null,
    q: number,
    round: number,
  ) {
    grid.density = density;
    grid.posts(below, z);
    grid.density = 1;
    if (ball && ball[2] > 1 && ball[2] < GAP - 1) this.drawBall(grid, ball);

    grid.density = density;
    grid.fill(z, -U, -V, U, V, '', Tone.None);
    grid.outline(z, -U, -V, U, V, Tone.Strong);

    // Title bar and menu.
    grid.line([-U, -58, z], [U, -58, z], Tone.Mid);
    for (const u of [-138, -124, -110]) grid.put(...grid.project([u, -70, z]), 'o', Tone.Strong);
    grid.line([-84, -58, z], [-84, V, z], Tone.Mid);
    [38, 28, 34, 24].forEach((length, i) => {
      const v = -36 + i * 24;
      grid.line([-136, v, z], [-136 + length, v, z], i === 0 ? Tone.Strong : Tone.Dim, '=');
    });

    // Text and button.
    grid.line([-66, 50, z], [8, 50, z], Tone.Strong, '=');
    grid.line([-66, 68, z], [-14, 68, z], Tone.Dim, '=');
    const pressed = q >= 0 && (q < 0.6 || q > 4.8);
    grid.fill(z, 40, 44, 126, 70, pressed ? '#' : '=', Tone.Accent);

    // Chart. The bars move to new values when the answer arrives.
    grid.line([-66, 26, z], [128, 26, z], Tone.Dim);
    const arrived = clamp01((q - 4.8) / 0.5);
    const change = arrived * arrived * (3 - 2 * arrived);
    const barWidth = grid.scale < 0.8 ? 2 : 3;
    for (let bar = 5; bar >= 0; bar -= 1) {
      const barHeight = mix(barLevel(round, bar), barLevel(round + 1, bar), change) * 74 * grid.scale;
      const [x, y] = grid.project([-52 + bar * 33, 22, z]);
      const tone = change > 0 && change < 1 ? Tone.Accent : Tone.Strong;
      for (let rise = 0; rise < barHeight; rise += CELL_H) {
        const char = rise + CELL_H >= barHeight ? '=' : '#';
        for (let w = 0; w < barWidth; w += 1) {
          grid.put(x + (w - 1) * CELL_W, y - rise, char, w === 2 ? Tone.Dim : tone);
        }
      }
    }
    if (q >= 0 && q < 0.6) grid.ring(z, BUTTON, q * 130);
    grid.density = 1;
  }

  private paint(
    context: CanvasRenderingContext2D,
    grid: Grid,
    level: number[],
    built: number[],
    active: Layer,
    labelled: boolean,
  ) {
    const colors = this.readColors();
    context.textBaseline = 'middle';
    context.textAlign = 'center';
    for (let tone: number = Tone.Dim; tone <= Tone.Accent; tone += 1) {
      context.fillStyle = colors.tones[tone];
      context.font = `${tone > Tone.Dim ? 700 : 500} 10px ${FONT}`;
      for (let n = 0; n < grid.chars.length; n += 1) {
        if (grid.tones[n] !== tone || !grid.chars[n]) continue;
        const column = n % grid.cols;
        const row = Math.floor(n / grid.cols);
        context.fillText(grid.chars[n], (column + 0.5) * CELL_W, (row + 0.5) * CELL_H);
      }
    }
    if (!labelled) return;
    context.textAlign = 'left';
    context.font = `13px ${FONT}`;
    this.labels.forEach((label, i) => {
      if (built[i] < 0.9) return;
      const front = grid.project([U, V, level[i]]);
      const back = grid.project([U, -V, level[i]]);
      const [x, y] = front[0] > back[0] ? front : back;
      context.fillStyle = active === i ? colors.tones[Tone.Accent] : colors.label;
      context.fillText(label, x + 14, y);
    });
  }
}
