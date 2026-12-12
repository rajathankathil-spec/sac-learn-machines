/* PBMET404 · Mechanics of Machinery (Mechanical Engineering) */
(() => {
const R = String.raw, SH = window.SHARED;
const use = (id, p, extra = {}) => ({ ...p, ...extra, id, body: p.body + (extra.more || ''), _flash: p.flash || [], _quiz: p.quiz || [] });

const M1 = [
 { id: 'me-intro', title: 'Kinematics, Dynamics, Mechanisms and Machines', sum: 'The scope of mechanics of machinery: kinematics against dynamics, mechanisms against machines and structures, planar and spatial mechanisms, and the three kinds of constrained motion.',
  chips: ['Kinematics', 'Kinetics and statics', 'Mechanism', 'Machine', 'Structure', 'Planar and spatial', 'Constrained motion'], anims: ['fourbar', 'slidercrank'],
  take: [R`Kinematics is the geometry of motion: displacement, velocity and acceleration, without forces.`, R`Dynamics adds forces. Kinetics deals with bodies in motion, statics with bodies at rest.`, R`Mechanism: a kinematic chain with one link fixed that transmits or transforms motion. Machine: a mechanism that transmits power or does useful work.`, R`Structure: an assembly of members with no relative motion, like a truss.`, R`Planar mechanisms move in parallel planes, as most linkages do. Spatial mechanisms move in three dimensions, like a robot arm or a Hooke's joint.`, R`Constrained motion can be completely, incompletely or successfully constrained.`],
  body: R`
<h2>Kinematics and dynamics</h2>
<p><b>Kinematics</b> studies relative motion between the parts of a mechanism: displacement, velocity and acceleration, without asking what forces cause them. It is the geometry of motion. <b>Dynamics</b> studies the forces acting on the parts. It divides into <b>kinetics</b> (forces and the motion they produce, including inertia) and <b>statics</b> (forces in equilibrium, with motion ignored).</p>
<h2>Mechanism, machine and structure</h2>
<table><tr><th></th><th>Mechanism</th><th>Machine</th><th>Structure</th></tr>
<tr><td>Purpose</td><td>Transmits or transforms motion</td><td>Transmits power or energy to do work</td><td>Carries load</td></tr>
<tr><td>Relative motion</td><td>Yes</td><td>Yes</td><td>None</td></tr>
<tr><td>Examples</td><td>Clock, typewriter, indicator</td><td>Lathe, IC engine, shaper</td><td>Truss, bridge, machine frame</td></tr></table>
<p>Every machine contains mechanisms, but a mechanism alone is not a machine unless it transmits useful power.</p>
<h2>Planar and spatial mechanisms</h2>
<p>In a <b>planar</b> mechanism, every point moves in a plane, and all those planes are parallel. The four-bar chain, slider-crank and cams are examples. A <b>spatial</b> mechanism has points moving along three-dimensional paths, like Hooke's joint, robot manipulators and the swash plate. A <b>spherical</b> mechanism is a special spatial case in which every link rotates about one fixed point.</p>
<h2>Types of constrained motion</h2>
<ul><li><b>Completely constrained:</b> motion in one definite direction, whatever the applied force. A piston in a cylinder, or a square bar in a square hole.</li>
<li><b>Incompletely constrained:</b> more than one motion is possible, and which happens depends on the force. A round shaft in a round hole can turn and also slide.</li>
<li><b>Successfully constrained:</b> incompletely constrained in itself, but made complete by an outside force such as gravity or a spring. A foot-step bearing, or an IC engine valve held on its cam.</li></ul>`,
  ex: [],
  _flash: [[R`Kinematics`, R`The study of motion (displacement, velocity, acceleration) without considering forces.`], [R`Kinetics`, R`The study of forces and the motion they produce.`], [R`Machine against mechanism`, R`A machine transmits power to do useful work; a mechanism transmits or modifies motion.`], [R`Spatial mechanism example`, R`Hooke's joint or a robot arm.`], [R`Successfully constrained motion`, R`Incomplete constraint made complete by an external force such as a spring.`]],
  _quiz: [{ q: R`Kinematics deals with:`, o: ['Forces in equilibrium', 'Motion without considering forces', 'Inertia forces only', 'Material strength'], a: 1, e: 'It is the geometry of motion.' }, { q: R`A foot-step bearing is an example of:`, o: ['Completely constrained motion', 'Incompletely constrained motion', 'Successfully constrained motion', 'Unconstrained motion'], a: 2, e: 'The load from the shaft keeps it seated.' }] },
 use('me-dof', SH.dof, { title: 'Degrees of Freedom, Mobility and Grashof’s Criterion', more: R`<h2>Mobility analysis: worked checks</h2><table><tr><th>Mechanism</th><th>n</th><th>j</th><th>h</th><th>F</th></tr><tr><td>Four-bar</td><td>4</td><td>4</td><td>0</td><td>1</td></tr><tr><td>Slider-crank</td><td>4</td><td>4</td><td>0</td><td>1</td></tr><tr><td>Five-bar</td><td>5</td><td>5</td><td>0</td><td>2</td></tr><tr><td>Watt or Stephenson six-bar</td><td>6</td><td>7</td><td>0</td><td>1</td></tr><tr><td>Cam with translating follower</td><td>3</td><td>2</td><td>1</td><td>1</td></tr><tr><td>Gear pair on a frame</td><td>3</td><td>2</td><td>1</td><td>1</td></tr></table>` }),
 { id: 'me-pairs', title: 'Kinematic Pairs, Chains and Inversions', sum: 'Classifying kinematic pairs, building kinematic chains, drawing kinematic diagrams, and the inversions of the four-bar, slider-crank and double slider-crank chains.',
  chips: ['Lower and higher pairs', 'Closed and unclosed pairs', 'Kinematic chain', 'Kinematic diagram', 'Four-bar inversions', 'Slider-crank inversions', 'Double slider-crank inversions'], anims: ['inversions', 'doubleslider'],
  take: [R`Pairs by contact: lower (surface) or higher (point or line). By motion: sliding, turning, rolling, screw, spherical. By closure: closed (form) or unclosed (force).`, R`Chain test (lower pairs): $l = 2p - 4$ and $j = \tfrac32 l - 2$. If the left side is greater, the chain is locked; if smaller, it is unconstrained.`, R`Inversion: fixing a different link of the same chain gives a different mechanism. Relative motions between links do not change.`, R`Four-bar inversions: beam engine, coupling rod of a locomotive, Watt's indicator.`, R`Slider-crank inversions: engine, Whitworth quick return or rotary engine, crank and slotted lever or oscillating cylinder, hand pump.`, R`Double slider-crank inversions: elliptical trammel, Scotch yoke, Oldham's coupling.`],
  body: R`
<h2>Kinematic pairs</h2>
<table><tr><th>Basis</th><th>Types and examples</th></tr>
<tr><td>Relative motion</td><td>Sliding (piston and cylinder), turning (shaft in bearing), rolling (ball bearing), screw (lead screw and nut), spherical (ball and socket)</td></tr>
<tr><td>Contact</td><td><b>Lower:</b> surface contact (all of the above except rolling). <b>Higher:</b> point or line contact (cam, gears, wheel on rail)</td></tr>
<tr><td>Mechanical constraint</td><td><b>Closed:</b> held together by geometry (pin joint). <b>Unclosed:</b> held by gravity or a spring (cam follower, shaft in foot-step bearing)</td></tr></table>
<h2>Kinematic chains</h2>
<p>A kinematic chain is a combination of pairs joined so that the last link connects to the first and each link moves definitely relative to the others. For a chain with only lower pairs, $l$ links, $p$ pairs and $j$ binary joints:</p>
<div class="eq">$$l = 2p - 4, \qquad j = \frac32 l - 2$$</div>
<p>If the left side is greater, the chain is <b>locked</b> (a structure). If it is smaller, the chain is <b>unconstrained</b>.</p>
<h3>Kinematic diagrams</h3>
<p>Draw links as lines, binary turning pairs as circles, ternary links as hatched triangles, sliders as boxes, and the frame with hatching. Number the links, with link 1 as the frame.</p>
<h2>Inversions of the four-bar chain</h2>
<ul><li><b>Beam engine (crank and lever):</b> the rotary motion of the crank becomes the rocking of the beam.</li><li><b>Coupling rod of a locomotive (double crank):</b> a parallelogram linkage in which both cranks turn.</li><li><b>Watt's indicator mechanism (double lever):</b> a point on the link traces an approximate straight line.</li></ul>
<h2>Inversions of the single slider-crank chain</h2>
<table><tr><th>Link fixed</th><th>Mechanism</th></tr>
<tr><td>Frame (cylinder)</td><td>Reciprocating engine and compressor</td></tr>
<tr><td>Crank</td><td>Whitworth quick return; Gnome rotary engine</td></tr>
<tr><td>Connecting rod</td><td>Crank and slotted lever quick return; oscillating cylinder engine</td></tr>
<tr><td>Slider</td><td>Hand pump (pendulum pump, or bull engine)</td></tr></table>
<h2>Inversions of the double slider-crank chain</h2>
<p>This chain has two sliding pairs and two turning pairs.</p>
<ul><li><b>Elliptical trammel:</b> two sliders move in perpendicular grooves. Any point on the connecting bar traces an ellipse, and its midpoint traces a circle.</li><li><b>Scotch yoke:</b> converts rotation into exact simple harmonic reciprocation, $x = r\cos\theta$.</li><li><b>Oldham's coupling:</b> joins two parallel shafts whose axes are slightly offset. The middle disc's tongues slide in slots, and the disc's centre traces a circle of diameter equal to the offset, at twice the shaft speed.</li></ul>`,
  ex: [{ q: R`Check whether a chain of 6 links with 7 lower pairs is constrained.`, steps: [R`Joint test: $j = \tfrac32 l - 2 = \tfrac32(6) - 2 = 7$.`, R`Actual $j = 7$, so the chain is constrained, consistent with Kutzbach $F = 3(5) - 14 = 1$.`], ans: 'A constrained kinematic chain (Watt or Stephenson six-bar).' }],
  _flash: [[R`Example of a screw pair`, R`Lead screw and nut of a lathe.`], [R`Unclosed (force-closed) pair`, R`A pair kept in contact by gravity or a spring, such as a cam and follower.`], [R`Chain test for constrained motion`, R`$j = \tfrac32 l - 2$; greater means locked, smaller means unconstrained.`], [R`Inversion with the crank fixed`, R`Whitworth quick return, or the rotary (Gnome) engine.`], [R`Inversion with the slider fixed`, R`Hand pump (pendulum pump).`], [R`Oldham's coupling`, R`An inversion of the double slider-crank chain that joins two parallel, slightly offset shafts.`], [R`Elliptical trammel`, R`Any point on the bar traces an ellipse; the midpoint traces a circle.`]],
  _quiz: [{ q: R`Fixing the connecting rod of a slider-crank chain gives:`, o: ['Reciprocating engine', 'Whitworth quick return', 'Oscillating cylinder engine', 'Hand pump'], a: 2, e: 'The connecting rod becomes the frame on which the cylinder oscillates.' }, { q: R`Which is NOT an inversion of the double slider-crank chain?`, o: ['Elliptical trammel', 'Scotch yoke', "Oldham's coupling", 'Beam engine'], a: 3, e: 'The beam engine is an inversion of the four-bar chain.' }, { q: R`The Scotch yoke produces:`, o: ['Uniform velocity', 'Simple harmonic motion', 'Quick return', 'Intermittent motion'], a: 1, e: R`$x = r\cos\theta$ exactly.` }, { q: R`Ball and socket joint is a:`, o: ['Turning pair', 'Spherical pair', 'Screw pair', 'Rolling pair'], a: 1, e: 'It allows rotation about any axis through the centre.' }] },
 { id: 'me-straight', title: 'Straight-Line Mechanisms', sum: 'Mechanisms that guide a point along a straight line using only turning pairs: exact ones (Peaucellier, Hart) and approximate ones (Watt, Grasshopper, Tchebicheff).',
  chips: ['Exact straight line', 'Peaucellier mechanism', "Hart's mechanism", 'Approximate straight line', "Watt's mechanism", 'Inversion geometry'], anims: ['straightline'],
  take: [R`Straight-line mechanisms guide a point along a straight path using turning pairs only, which wear far less than slides.`, R`Exact mechanisms rely on the geometry of inversion: if $OP \cdot OQ$ is constant and Q moves on a circle through O, then P moves on a straight line.`, R`Peaucellier has 8 links (6 moving plus frame and rocker), with a rhombus and two equal long links.`, R`Hart's mechanism needs only 6 links; it uses a crossed parallelogram (antiparallelogram).`, R`Watt's mechanism (two equal rockers and a coupler) gives an approximate straight line at the coupler's midpoint over a limited range.`, R`Other approximate mechanisms: Grasshopper (modified Scott Russell), Tchebicheff, Robert's.`],
  body: R`
<h2>The principle behind exact straight lines</h2>
<p>Let a point Q move on a circle that passes through a fixed point O. If another point P is kept on the line OQ with $OP \cdot OQ = k^2$ (constant), then P moves on a <b>straight line</b> perpendicular to the diameter through O. This is geometric <b>inversion</b> in a circle, and every exact straight-line linkage builds this relationship out of links.</p>
<h2>Peaucellier mechanism (exact)</h2>
<p>A rhombus ABCD... here labelled A, C, B, P with all sides $s$. Two equal long links OA and OB, of length $L$, join the frame point O to opposite corners A and B. Corner C is driven round a circle through O by a rocker QC (with $QO = QC$). Then:</p>
<div class="eq">$$OC \cdot OP = L^2 - s^2 = \text{constant}$$</div>
<p>So P traces an exact straight line, perpendicular to OQ at a distance $(L^2 - s^2)/2\,QO$ from O.</p>
<h2>Hart's mechanism (exact)</h2>
<p>Uses a crossed four-bar (antiparallelogram) of links with $AB = CD$ and $AD = BC$. Fixed point O and the tracing points lie on a line parallel to the diagonals. With one point moving on a circle through O, $OP \cdot OQ$ is constant and P moves in a straight line. It needs fewer links than Peaucellier.</p>
<h2>Approximate straight-line mechanisms</h2>
<ul><li><b>Watt's mechanism:</b> two equal links pivoted at opposite ends, joined by a short coupler. The coupler's midpoint traces a figure eight whose central part is nearly straight. Watt used it to guide the piston rod of his beam engine.</li>
<li><b>Modified Scott Russell (Grasshopper) mechanism:</b> a slider replaced by a long rocker; used in early engines.</li>
<li><b>Tchebicheff mechanism:</b> crossed four-bar whose coupler midpoint moves nearly straight.</li>
<li><b>Robert's mechanism:</b> a symmetric four-bar with a triangular coupler.</li></ul>
<div class="tip">In the animation, switch between Peaucellier and Watt. Peaucellier's point stays exactly on the dashed line; Watt's point wanders off it towards the ends of its travel.</div>`,
  ex: [{ q: R`In a Peaucellier mechanism the long links are 110 mm, the rhombus sides 45 mm and the rocker QC (with QO = QC) 40 mm. Find where the straight line lies.`, steps: [R`$OC \cdot OP = L^2 - s^2 = 110^2 - 45^2 = 12\,100 - 2025 = 10\,075$ mm².`, R`The line is at $x = (L^2 - s^2)/(2\,QO) = 10\,075/80$ from O, perpendicular to OQ.`], ans: '125.9 mm from O, perpendicular to OQ.' }],
  _flash: [[R`Two exact straight-line mechanisms`, R`Peaucellier and Hart.`], [R`Number of links in Hart's mechanism`, R`Six.`], [R`Principle of the Peaucellier mechanism`, R`$OC \cdot OP$ is constant while C moves on a circle through O, so P moves on a straight line.`], [R`Watt's mechanism`, R`An approximate straight-line mechanism: two equal rockers and a coupler, with the midpoint tracing a nearly straight line.`]],
  _quiz: [{ q: R`Which is an exact straight-line mechanism?`, o: ["Watt's", 'Grasshopper', 'Peaucellier', 'Tchebicheff'], a: 2, e: 'Peaucellier and Hart are exact; the others are approximate.' }, { q: R`Hart's mechanism uses:`, o: ['A rhombus', 'An antiparallelogram (crossed four-bar)', 'Two sliders', 'A cam'], a: 1, e: 'Its crossed parallelogram gives the inversion property with only six links.' }] },
 use('me-steering', SH.steering),
];

const M2 = [
 use('me-relvel', SH.velrel, { title: 'Velocity Analysis: Relative Velocity Method (up to Six Links)', more: R`<h2>Mechanisms with more than four links</h2><p>For a six-link mechanism, solve it one four-bar or slider loop at a time. Start from the driving crank, find the velocity of a point that connects to the next loop (often using the velocity image of a ternary link), then treat that point as the known input of the next loop. Typical examples are the Whitworth quick return with its ram, the shaper mechanism, and Stephenson or Watt six-bars.</p>` }),
 { id: 'me-ic', title: 'Instantaneous Centre and Kennedy’s Theorem', sum: 'The point about which a link is momentarily rotating: how many there are, how to locate them by inspection and by Kennedy’s theorem, and how to read velocities straight from them.',
  chips: ['Instantaneous centre', 'Number of ICs', 'Primary ICs by inspection', "Kennedy's theorem", 'Circle diagram', 'Velocity from ICs'], anims: ['icentres'],
  take: [R`The instantaneous centre (IC) of two bodies is the point where they have the same velocity: their momentary centre of relative rotation.`, R`Number of ICs: $N = \dfrac{n(n - 1)}{2}$. A four-bar has 6 and a six-link mechanism has 15.`, R`By inspection: a pin joint is an IC; a slider on a straight guide has its IC at infinity perpendicular to the guide; pure rolling puts the IC at the contact point.`, R`Kennedy's (three centres in line) theorem: the three ICs of any three bodies lie on one straight line.`, R`Velocity of a point $= \omega \times$ its distance from the IC, perpendicular to the line joining them.`, R`The circle diagram helps track which ICs are known (solid lines) and which are found (dashed lines).`],
  body: R`
<h2>What an instantaneous centre is</h2>
<p>At any instant, a link in plane motion can be treated as rotating about some point, which may be off the link. At that point its velocity is zero relative to the reference body. For a link rotating about a fixed point, the instantaneous centre is the fixed pivot. For a coupler, it moves from instant to instant. Its path relative to the frame is the <b>space centrode</b>; relative to the moving link, the <b>body centrode</b>.</p>
<h2>How many?</h2>
<div class="eq">$$N = \frac{n(n - 1)}{2}$$</div>
<p>Types: <b>fixed</b> ICs stay put (pivots on the frame). <b>Permanent</b> ICs move but always stay at a pin between two moving links. <b>Neither fixed nor permanent</b> ICs, like $I_{13}$ and $I_{24}$ in a four-bar, move with the configuration.</p>
<h2>Locating ICs by inspection (primary ICs)</h2>
<table><tr><th>Connection</th><th>Instantaneous centre</th></tr>
<tr><td>Pin joint</td><td>At the pin centre</td></tr>
<tr><td>Slider on a straight path</td><td>At infinity, perpendicular to the path</td></tr>
<tr><td>Slider on a curved path</td><td>At the centre of curvature</td></tr>
<tr><td>Pure rolling</td><td>At the point of contact</td></tr>
<tr><td>Rolling with sliding (cam, gear teeth)</td><td>Somewhere on the common normal at the contact point</td></tr></table>
<h2>Kennedy's theorem</h2>
<p>If three bodies move relative to one another, their three instantaneous centres lie on a straight line. For a four-bar 1-2-3-4: $I_{13}$ lies on the line through $I_{12}$ and $I_{23}$ <b>and</b> on the line through $I_{14}$ and $I_{34}$, so it is where those lines cross. Similarly, $I_{24}$ is where the line $I_{12}I_{14}$ crosses $I_{23}I_{34}$.</p>
<h3>Circle diagram method</h3>
<ol><li>Mark points 1 to $n$ round a circle.</li><li>Join the pairs whose ICs are already known, with solid lines.</li><li>A dashed line that completes two triangles shows an IC that can be found: the two triangles give two lines to intersect.</li><li>Repeat until every pair is joined.</li></ol>
<h2>Velocities from ICs</h2>
<p>Once $I_{13}$ is known, the coupler 3 is momentarily rotating about it. So $\omega_3 = \dfrac{v_A}{I_{13}A}$ and $v_B = \omega_3 \cdot I_{13}B$, perpendicular to $I_{13}B$. Using $I_{24}$: since points of 2 and 4 coincide there, $\omega_2 \cdot I_{12}I_{24} = \omega_4 \cdot I_{14}I_{24}$, which gives the angular velocity ratio directly.</p>`,
  ex: [{ q: R`How many instantaneous centres are there in (a) a slider-crank, (b) a six-link mechanism? List the primary ICs of the slider-crank.`, steps: [R`(a) $n = 4$: $N = 4(3)/2 = 6$. (b) $n = 6$: $N = 6(5)/2 = 15$.`, R`Slider-crank primary ICs: $I_{12}$ (crank pivot), $I_{23}$ (crank pin), $I_{34}$ (gudgeon pin), $I_{14}$ (at infinity, perpendicular to the line of stroke).`, R`$I_{13}$ is where line $I_{12}I_{23}$ (the crank, extended) meets the perpendicular to the stroke through B. $I_{24}$ is where line $I_{23}I_{34}$ meets the perpendicular to the stroke through O.`], ans: '6 and 15; four primary ICs plus I₁₃ and I₂₄ found by Kennedy.' }],
  _flash: [[R`Number of ICs in a mechanism`, R`$N = n(n - 1)/2$`], [R`Kennedy's theorem`, R`Three bodies in relative plane motion have three ICs lying on one straight line.`], [R`IC of a slider on a straight guide`, R`At infinity, perpendicular to the guide.`], [R`IC for pure rolling`, R`At the point of contact.`], [R`Space centrode`, R`The path of the IC relative to the fixed link.`]],
  _quiz: [{ q: R`A six-link mechanism has how many instantaneous centres?`, o: ['6', '12', '15', '30'], a: 2, e: R`$6 \times 5/2 = 15$.` }, { q: R`For a slider moving on a curved guide, the IC lies at:`, o: ['Infinity', 'The centre of curvature', 'The slider centre', 'The contact point'], a: 1, e: 'The slider is momentarily turning about that centre.' }, { q: R`In a four-bar, $I_{13}$ is found where line $I_{12}I_{23}$ meets line:`, o: ['$I_{14}I_{34}$', '$I_{12}I_{14}$', '$I_{23}I_{34}$', '$I_{24}I_{14}$'], a: 0, e: R`Both lines must contain $I_{13}$ by Kennedy's theorem (bodies 1-2-3 and 1-3-4).` }] },
 use('me-acc', SH.accel),
];

const M3 = [
 { id: 'me-synth', title: 'Kinematic Synthesis of Planar Mechanisms', sum: 'Designing a mechanism to do a given job: type, number and dimensional synthesis, function, path and motion generation, precision points, Chebyshev spacing and Freudenstein’s equation.',
  chips: ['Type synthesis', 'Number synthesis', 'Dimensional synthesis', 'Function, path and motion generation', 'Precision points', 'Chebyshev spacing', "Freudenstein's equation"], anims: ['freudenstein', 'fourbar'],
  take: [R`Analysis finds the motion of a given mechanism. Synthesis designs a mechanism for a required motion.`, R`Type synthesis picks the kind of mechanism; number synthesis the number of links and joints; dimensional synthesis the link lengths.`, R`Function generation: output angle a function of input angle. Path generation: a coupler point follows a path. Motion generation: a body is guided through set positions.`, R`Precision points are where the mechanism matches the function exactly. Elsewhere there is structural error.`, R`Chebyshev spacing for $n$ points: $x_j = \dfrac{x_s + x_f}{2} - \dfrac{x_f - x_s}{2}\cos\dfrac{(2j - 1)\pi}{2n}$.`, R`Freudenstein: $K_1\cos\phi - K_2\cos\theta + K_3 = \cos(\theta - \phi)$, with $K_1 = d/a$, $K_2 = d/c$, $K_3 = \dfrac{a^2 - b^2 + c^2 + d^2}{2ac}$.`],
  body: R`
<h2>Analysis against synthesis</h2>
<p>Kinematic <b>analysis</b> takes a mechanism and finds its motion. Kinematic <b>synthesis</b> runs the other way: given the required motion, design the mechanism.</p>
<table><tr><th>Stage</th><th>Question answered</th></tr>
<tr><td><b>Type synthesis</b></td><td>Which kind of mechanism: linkage, cam, gears, belt?</td></tr>
<tr><td><b>Number synthesis</b></td><td>How many links and joints give the required degrees of freedom? (Grübler: $3n - 2j - 4 = 0$)</td></tr>
<tr><td><b>Dimensional synthesis</b></td><td>What link lengths and angles produce the motion?</td></tr></table>
<h2>Three tasks of dimensional synthesis</h2>
<ul><li><b>Function generation:</b> make the output angle $\phi$ a set function of the input angle $\theta$, for example $y = \log x$ for a mechanical calculator.</li>
<li><b>Path generation:</b> make a coupler point follow a given curve, like a film-advance claw.</li>
<li><b>Motion (rigid body) generation:</b> carry a link through a set of positions, like a bucket on a loader.</li></ul>
<h2>Precision points and structural error</h2>
<p>A four-bar has only a few design variables, so it can satisfy a function exactly at only a few <b>precision points</b>. Between them there is <b>structural error</b>, which no amount of manufacturing accuracy can remove. Placing the points by <b>Chebyshev spacing</b> roughly minimises the largest error over the range:</p>
<div class="eq">$$x_j = \frac{x_s + x_f}{2} - \frac{x_f - x_s}{2}\cos\frac{(2j - 1)\pi}{2n}, \qquad j = 1, \dots, n$$</div>
<p>Graphically: draw a semicircle on the range $x_s$ to $x_f$, mark points on it at equal angles, offset by half a step from each end, and project them down onto the diameter.</p>
<h3>Mapping x and y to angles</h3>
<div class="eq">$$\theta_j = \theta_s + \frac{x_j - x_s}{x_f - x_s}\Delta\theta, \qquad \phi_j = \phi_s + \frac{y_j - y_s}{y_f - y_s}\Delta\phi$$</div>
<h2>Freudenstein's equation</h2>
<p>From the loop of a four-bar with crank $a$ at $\theta$, coupler $b$, rocker $c$ at $\phi$ and frame $d$:</p>
<div class="eq">$$K_1\cos\phi - K_2\cos\theta + K_3 = \cos(\theta - \phi)$$
$$K_1 = \frac{d}{a}, \quad K_2 = \frac{d}{c}, \quad K_3 = \frac{a^2 - b^2 + c^2 + d^2}{2ac}$$</div>
<p>Write the equation at each of three precision points to get three linear equations in $K_1$, $K_2$ and $K_3$. Solve them, choose $d$, and get $a = d/K_1$, $c = d/K_2$ and $b = \sqrt{a^2 + c^2 + d^2 - 2acK_3}$.</p>`,
  ex: [{ q: R`Design a four-bar to coordinate three positions: $(\theta, \phi) = (40^\circ, 60.8^\circ), (80^\circ, 79.7^\circ), (120^\circ, 103.0^\circ)$. Take the frame $d = 90$ mm.`, steps: [R`Write $K_1\cos\phi_j - K_2\cos\theta_j + K_3 = \cos(\theta_j - \phi_j)$ for $j = 1, 2, 3$.`, R`$j = 1$: $0.4879K_1 - 0.7660K_2 + K_3 = 0.9348$. $j = 2$: $0.1788K_1 - 0.1736K_2 + K_3 = 1.0000$. $j = 3$: $-0.2250K_1 + 0.5K_2 + K_3 = 0.9744$.`, R`Solving: $K_1 = 2.252$, $K_2 = 1.285$, $K_3 = 0.8205$.`, R`$a = 90/2.252 = 40.0$ mm, $c = 90/1.285 = 70.1$ mm.`, R`$b = \sqrt{40^2 + 70.1^2 + 90^2 - 2(40)(70.1)(0.8205)} = 100.1$ mm.`], ans: R`$a = 40$ mm, $b = 100$ mm, $c = 70$ mm, $d = 90$ mm` }, { q: R`Find three Chebyshev precision points for $1 \le x \le 2$.`, steps: [R`$x_j = 1.5 - 0.5\cos\frac{(2j - 1)\pi}{6}$.`, R`$j = 1$: $1.5 - 0.5\cos 30^\circ = 1.067$. $j = 2$: $1.5 - 0.5\cos 90^\circ = 1.5$. $j = 3$: $1.5 - 0.5\cos 150^\circ = 1.933$.`], ans: '1.067, 1.500, 1.933' }],
  _flash: [[R`Type, number and dimensional synthesis`, R`Choosing the kind of mechanism; the number of links and joints; the link dimensions.`], [R`Function generation`, R`Designing a mechanism whose output is a set function of its input.`], [R`Path generation`, R`A coupler point is made to follow a given path.`], [R`Precision points`, R`Points where the mechanism reproduces the required function exactly.`], [R`Structural error`, R`The theoretical difference between generated and desired output away from the precision points.`], [R`Chebyshev spacing`, R`$x_j = \frac{x_s + x_f}{2} - \frac{x_f - x_s}{2}\cos\frac{(2j - 1)\pi}{2n}$`], [R`Freudenstein's equation`, R`$K_1\cos\phi - K_2\cos\theta + K_3 = \cos(\theta - \phi)$`]],
  _quiz: [{ q: R`Designing a mechanism so a coupler point follows a given curve is:`, o: ['Function generation', 'Path generation', 'Motion generation', 'Number synthesis'], a: 1, e: 'The path of a point is prescribed.' }, { q: R`In Freudenstein's equation, $K_1$ equals:`, o: ['$d/a$', '$d/c$', '$a/d$', '$c/d$'], a: 0, e: R`$K_1 = d/a$ and $K_2 = d/c$.` }, { q: R`Chebyshev spacing is used to:`, o: ['Find link lengths', 'Place precision points to minimise structural error', 'Count degrees of freedom', 'Draw cam profiles'], a: 1, e: 'It spreads the points so that the peak error is roughly minimised.' }] },
 use('me-camtypes', SH.camTypes),
 use('me-cammotion', SH.camMotion),
 use('me-camprofile', SH.camProfile),
];

const M4 = [
 use('me-gears', SH.gearTerms),
 use('me-law', SH.gearLaw),
 { id: 'me-interf', title: 'Interference, Undercutting and Backlash', sum: 'Why gears with too few teeth interfere, the minimum number of teeth for a pinion meshing with a gear or a rack, how undercutting happens, and why backlash is needed.',
  chips: ['Interference', 'Minimum number of teeth', 'Maximum addendum', 'Undercutting', 'Backlash', 'Remedies'], anims: ['interference', 'gearmesh'],
  take: [R`Interference happens when the tip of one tooth contacts the non-involute flank of the other, below its base circle.`, R`No interference if each addendum circle meets the line of action within the tangent points of the base circles.`, R`Maximum addendum radius of the wheel: $R_{A,max} = \sqrt{R^2 + r(r + 2R)\sin^2\phi}$.`, R`Minimum teeth on the wheel: $T = \dfrac{2A_w}{\sqrt{1 + \frac{1}{G}\left(\frac{1}{G} + 2\right)\sin^2\phi} - 1}$, and the pinion has $t = T/G$.`, R`Pinion meshing with a rack: $t_{min} = \dfrac{2A_w}{\sin^2\phi}$, about 18 teeth at $20^\circ$ and 32 at $14\tfrac12^\circ$.`, R`Remedies: larger pressure angle, stub teeth, undercut or modified (corrected) profiles, more teeth.`],
  body: R`
<h2>What causes interference</h2>
<p>An involute only exists outside its base circle. If the addendum of the mating gear reaches inside the line of action beyond the <b>tangent point</b> of the pinion's base circle, the tip of the wheel tooth would contact the non-involute part of the pinion flank. The teeth would then jam. This is <b>interference</b>.</p>
<p>To avoid it, the addendum circles of both gears must cut the line of action between the two tangent points $T_1$ and $T_2$. So the largest wheel addendum radius allowed is:</p>
<div class="eq">$$R_{A,max} = \sqrt{R^2\cos^2\phi + (r + R)^2\sin^2\phi} = \sqrt{R^2 + r(r + 2R)\sin^2\phi}$$</div>
<h2>Minimum number of teeth</h2>
<p>With addendum $A_w m$ on the wheel, gear ratio $G = T/t$ and pressure angle $\phi$:</p>
<div class="eq">$$T_{min} = \frac{2A_w}{\sqrt{1 + \dfrac1G\left(\dfrac1G + 2\right)\sin^2\phi} - 1}, \qquad t_{min} = \frac{T_{min}}{G}$$</div>
<p>For equal gears ($G = 1$) at $20^\circ$ this gives about 13 teeth. For a pinion meshing with a <b>rack</b> ($G \to \infty$):</p>
<div class="eq">$$t_{min} = \frac{2A_w}{\sin^2\phi}$$</div>
<table><tr><th>Pressure angle</th><th>Rack: minimum pinion teeth</th></tr><tr><td>$14\tfrac12^\circ$</td><td>32</td></tr><tr><td>$20^\circ$</td><td>18 (17.1)</td></tr><tr><td>$25^\circ$</td><td>12 (11.2)</td></tr></table>
<h2>Undercutting</h2>
<p>When a gear with too few teeth is generated by a rack cutter or hob, the cutter's tip removes material from the flank just above the root, cutting away part of the involute. The tooth is weakened and the contact ratio is reduced. Undercutting is interference that happens during manufacture.</p>
<h2>Backlash</h2>
<p>Backlash is the amount by which the tooth space exceeds the thickness of the engaging tooth, measured on the pitch circle. A little is needed for lubrication, thermal expansion and errors. Too much causes impact and noise when the drive reverses, so it must be minimised in positioning systems such as machine tool feeds.</p>
<h2>Ways to avoid interference</h2>
<ul><li>Use a larger pressure angle ($20^\circ$ or $25^\circ$ instead of $14\tfrac12^\circ$).</li><li>Use stub teeth, with a reduced addendum ($0.8m$).</li><li>Use profile-shifted (corrected) gears with a larger pinion addendum and a smaller wheel addendum.</li><li>Increase the number of teeth on the pinion.</li><li>Undercut the flank in a controlled way.</li></ul>`,
  ex: [{ q: R`Find the minimum number of teeth on a pinion meshing with a gear 3 times its size, $20^\circ$ involute, addendum 1 module. What would it be for a rack?`, steps: [R`$\sin^2 20^\circ = 0.1170$ and $G = 3$.`, R`$\frac1G\left(\frac1G + 2\right)\sin^2\phi = \frac13(2.333)(0.1170) = 0.0910$.`, R`$T_{min} = 2/(\sqrt{1.0910} - 1) = 2/0.0445 = 44.9$, so $t_{min} = 44.9/3 = 14.98$. Use 15 teeth.`, R`Rack: $2/0.1170 = 17.1$. Use 18 teeth.`], ans: '15 teeth with the 3 : 1 gear; 18 teeth with a rack.' }],
  _flash: [[R`Interference in gears`, R`The tip of one tooth contacts the non-involute flank of the mating tooth, below its base circle.`], [R`Minimum teeth on a pinion meshing with a rack`, R`$2A_w/\sin^2\phi$: 18 for $20^\circ$, 32 for $14\tfrac12^\circ$`], [R`Undercutting`, R`Removal of the flank near the root by the cutter tip when there are too few teeth.`], [R`Backlash`, R`The difference between tooth space and the mating tooth's thickness on the pitch circle.`], [R`Two ways to avoid interference`, R`Larger pressure angle; stub teeth or profile shift.`]],
  _quiz: [{ q: R`Interference can be reduced by:`, o: ['Decreasing pressure angle', 'Increasing pressure angle', 'Increasing addendum', 'Reducing the number of teeth'], a: 1, e: 'A larger pressure angle moves the tangent points outward, giving more room.' }, { q: R`The minimum number of pinion teeth meshing with a rack at $20^\circ$ is about:`, o: ['12', '14', '18', '32'], a: 2, e: R`$2/\sin^2 20^\circ = 17.1$, so 18 teeth.` }, { q: R`Undercutting:`, o: ['Strengthens the tooth', 'Weakens the tooth and reduces contact ratio', 'Removes backlash', 'Increases pressure angle'], a: 1, e: 'Material is removed where the tooth is most highly stressed.' }] },
 use('me-trains', SH.trains),
];

const modules = [
  { n: 1, title: 'Mechanisms, Chains and Inversions', short: 'Mechanisms', hours: 9, sum: 'Kinematics and dynamics, mobility (Kutzbach, Grübler, Grashof), pairs, chains, inversions, straight-line mechanisms and steering gears.', topics: M1 },
  { n: 2, title: 'Velocity and Acceleration Analysis', short: 'Velocity and acceleration', hours: 9, sum: 'Relative velocity, instantaneous centres and Kennedy’s theorem, relative acceleration and the Coriolis component.', topics: M2 },
  { n: 3, title: 'Kinematic Synthesis and Cams', short: 'Synthesis and cams', hours: 9, sum: 'Type, number and dimensional synthesis, Freudenstein’s equation, cam and follower types, follower motions and cam profiles.', topics: M3 },
  { n: 4, title: 'Gears and Gear Trains', short: 'Gears', hours: 9, sum: 'Gear classification and terminology, law of gearing, contact ratio, interference, and simple, compound and planetary trains.', topics: M4 },
];
const flash = [], quiz = [];
modules.forEach(m => m.topics.forEach(t => { (t._flash || []).forEach(([q, a]) => flash.push({ m: m.n, q, a })); (t._quiz || []).forEach(q => quiz.push({ ...q, m: m.n, t: t.id })); }));

window.SUBJECTS = window.SUBJECTS || {};
window.SUBJECTS.me = {
  id: 'me', code: 'PBMET404', branch: 'Mechanical Engineering', name: 'Mechanics of Machinery', short: 'Mechanics of Machinery', color: '#2563eb',
  title: R`Mechanics <em>of Machinery</em>`,
  lede: 'Mechanisms, velocity and acceleration analysis, kinematic synthesis, cams and gears, for KTU PBMET404. Built from the syllabus and the class notes.',
  hero: { title: 'A four-bar chain', anim: 'fourbar', key: 'a', label: 'Crank length a', min: 10, max: 80, val: 30, sp: 1, note: v => { const L = [v, 90, 70, 100], s = Math.min(...L), l = Math.max(...L), pq = L.reduce((x, y) => x + y) - s - l; return `s + l = ${s + l}, p + q = ${pq}: ${s + l <= pq ? (s === v ? 'Grashof crank-rocker. The crank turns fully.' : 'Grashof, but the crank is not the shortest link, so it rocks.') : 'non-Grashof. Every link only rocks.'}`; } },
  storyHead: 'Every machine starts as a chain of links',
  story: ['First the frame: the fixed link, number 1, that every other link moves against.', 'Add a crank, link 2. It is the input and turns fully about a fixed pivot.', 'The coupler, link 3, floats between the two cranks. Every point on it traces its own coupler curve.', 'Close the loop with the rocker, link 4. Four links and four turning pairs give F = 3(4 − 1) − 2(4) = 1.', 'Turn the crank and the coupler point traces its curve. Choosing link lengths to shape that curve is kinematic synthesis.', 'Add gears and the chain becomes a machine. Velocity polygons, instantaneous centres and gear trains describe how it moves.'],
  animBlurb: 'Change the dimensions and watch inversions, straight-line mechanisms, instantaneous centres, velocity polygons, Coriolis, Freudenstein synthesis, cams and gears respond.',
  labTitle: 'Mechanism lab', labBlurb: 'Analyse four-bar and slider-crank mechanisms, draw velocity and acceleration polygons, synthesise a function generator, and build cams and gear trains.',
  lab: ['fourbar', 'slidercrank', 'velpoly', 'icentres', 'coriolis', 'freudenstein', 'cam', 'gearmesh', 'geartrain'],
  objectives: ['Understand the kinematics of different mechanisms.', 'Understand the motion resulting from a given set of linkages, and synthesise mechanisms.', 'Understand and design cam mechanisms for specified output motions.', 'Understand the basic concepts of toothed gearing and the kinematics of gear trains.'],
  ltpr: '3 : 0 : 0 : 1', prereq: 'Nil', books: 'Reference: S. S. Rattan, Theory of Machines; A. Ghosh and A. K. Mallik, Theory of Mechanisms and Machines.',
  projects: [['Code an analysis', 'Write a program for the position, velocity and acceleration of a four-bar or slider-crank, and compare it with graphical results.'], ['Computer model', 'Model a quick return or straight-line mechanism in CAD and simulate its motion.'], ['Function generator', "Synthesise a four-bar with Freudenstein's equation and build a working cardboard or acrylic prototype."], ['Cam and gear prototype', 'Design and 3D print a cam with a roller follower, or an epicyclic gear train.']],
  modules, flash, quiz,
  exam: {
    a: [
      { m: 1, q: 'Distinguish between kinematics and kinetics.', ans: 'Kinematics studies motion (displacement, velocity, acceleration) without forces. Kinetics studies the forces that act and the motion they cause.' },
      { m: 1, q: "State Grübler's criterion and find F for a mechanism with 8 links and 10 lower pairs.", ans: R`For $F = 1$: $3n - 2j - 4 = 0$. Kutzbach: $F = 3(8 - 1) - 2(10) = 21 - 20 = 1$.` },
      { m: 1, q: 'Name the inversions of the double slider-crank chain.', ans: "Elliptical trammel, Scotch yoke, Oldham's coupling." },
      { m: 1, q: 'Differentiate exact and approximate straight-line mechanisms, with examples.', ans: 'Exact ones (Peaucellier, Hart) trace a true straight line using inversion geometry. Approximate ones (Watt, Grasshopper, Tchebicheff) are nearly straight over part of their travel.' },
      { m: 2, q: "State and prove Kennedy's theorem (outline).", ans: 'The three ICs of three bodies in relative plane motion lie on a straight line. Proof: if I₂₃ were off the line I₁₂I₁₃, the velocity of that point as a point of body 2 (perpendicular to I₁₂ to the point) and as a point of body 3 (perpendicular to I₁₃ to the point) would differ in direction, so it could not be a common point. Hence it lies on the line.' },
      { m: 2, q: 'How many instantaneous centres does a six-link mechanism have?', ans: R`$N = n(n - 1)/2 = 6(5)/2 = 15$.` },
      { m: 2, q: 'What is the Coriolis component and how is its direction found?', ans: R`$2v\omega$: present when a point slides with velocity $v$ along a link rotating at $\omega$. Its direction is the sliding velocity rotated $90^\circ$ in the sense of $\omega$.` },
      { m: 2, q: 'Define velocity image.', ans: 'The figure in the velocity polygon formed by the velocity points of a link. It is similar to the link and turned through 90°, so a point on a link divides its polygon side in the same ratio.' },
      { m: 3, q: 'Distinguish function, path and motion generation.', ans: 'Function generation relates output to input by a function; path generation makes a coupler point follow a path; motion generation guides a whole link through set positions.' },
      { m: 3, q: 'What is Chebyshev spacing?', ans: R`A way of placing $n$ precision points to roughly minimise structural error: $x_j = \frac{x_s + x_f}{2} - \frac{x_f - x_s}{2}\cos\frac{(2j - 1)\pi}{2n}$.` },
      { m: 3, q: 'Define pressure angle and pitch point of a cam.', ans: 'Pressure angle is the angle between the normal to the pitch curve and the direction of follower motion. Pitch point is the point on the pitch curve where the pressure angle is greatest.' },
      { m: 3, q: 'Why is cycloidal motion preferred for high-speed cams?', ans: 'Its acceleration is zero at the start and end and changes continuously, so there is no infinite jerk, less vibration and less wear.' },
      { m: 4, q: 'State the law of gearing.', ans: 'The common normal at the point of contact must always pass through a fixed pitch point on the line of centres, which keeps the velocity ratio constant.' },
      { m: 4, q: 'Define contact ratio. Why should it be more than 1?', ans: 'Arc of contact ÷ circular pitch. If it is below 1, there are moments with no pair of teeth in contact, so transmission becomes intermittent and noisy.' },
      { m: 4, q: 'What is interference in involute gears?', ans: 'The tip of one tooth contacts the non-involute part of the mating flank, below its base circle, so the teeth would jam or undercut.' },
      { m: 4, q: 'Differentiate simple and compound gear trains.', ans: 'A simple train has one gear on each shaft, and the ratio depends only on the first and last gears. A compound train has two or more gears on an intermediate shaft, so a large ratio fits in a small space.' },
    ],
    b: [
      { m: 1, q: R`A car has wheelbase 2.8 m and pivot distance 1.2 m. Find the Davis arm angle, and the outer wheel angle when the inner wheel turns through $30^\circ$.`, steps: [R`$\tan\alpha = 1.2/5.6 \Rightarrow \alpha = 12.09^\circ$.`, R`$\cot\phi = \cot 30^\circ + 1.2/2.8 = 2.1607$.`], ans: R`$\alpha = 12.09^\circ$, $\phi = 24.84^\circ$` },
      { m: 1, q: R`Classify the four-bar with frame 60, crank 30, coupler 70 and rocker 50 mm, and name the mechanisms obtained by fixing each link.`, steps: [R`$s + l = 100 \le p + q = 110$: Grashof.`, R`Fix the frame (next to the shortest): crank-rocker. Fix the 30 mm crank: double crank.`, R`Fix the coupler (next to the shortest): crank-rocker. Fix the 50 mm rocker (opposite the shortest): double rocker.`], ans: 'A Grashof crank-rocker; its inversions are listed above.' },
      { m: 2, q: R`A four-bar has frame 300, crank 100, coupler 250 and rocker 200 mm. The crank turns at 10 rad/s at $60^\circ$. Find $\omega_3$, $\omega_4$ and $v_B$.`, steps: [R`$v_A = 1.0$ m/s; $\theta_3 = 26.5^\circ$, $\theta_4 = 97.6^\circ$.`, R`$\omega_3 = -2.58$ rad/s; $\omega_4 = 2.92$ rad/s.`, R`$v_B = \omega_4 \times 0.2 = 0.583$ m/s.`], ans: R`$\omega_3 = 2.58$ rad/s clockwise, $\omega_4 = 2.92$ rad/s anticlockwise, $v_B = 0.583$ m/s` },
      { m: 2, q: R`In a slider-crank (crank 150 mm, rod 600 mm, 300 rpm, $\theta = 45^\circ$), find the piston acceleration and the rod's angular acceleration.`, steps: [R`$v_B = 3.93$ m/s and $\omega_{AB} = 5.64$ rad/s.`, R`$a_A = 148.0$ m/s² and $a^r_{BA} = 19.1$ m/s².`, R`From the polygon: $a_B = 105.3$ m/s² and $a^t_{BA} = 102.9$ m/s².`], ans: R`$a_B = 105.3$ m/s², $\alpha_{AB} = 171.5$ rad/s²` },
      { m: 3, q: R`Synthesise a four-bar through $(\theta, \phi) = (40^\circ, 60.8^\circ), (80^\circ, 79.7^\circ), (120^\circ, 103.0^\circ)$ with $d = 90$ mm.`, steps: [R`Set up Freudenstein's equation at the three points.`, R`$K_1 = 2.252$, $K_2 = 1.285$, $K_3 = 0.8205$.`, R`$a = d/K_1$, $c = d/K_2$, $b = \sqrt{a^2 + c^2 + d^2 - 2acK_3}$.`], ans: 'a = 40, b = 100, c = 70 mm' },
      { m: 3, q: R`A cam lifts a follower 30 mm with SHM over $120^\circ$ at 300 rpm. Find $v_{max}$ and $a_{max}$, and compare with cycloidal motion.`, steps: [R`$\omega = 31.42$ rad/s, $\theta_o = 2.094$ rad.`, R`SHM: $v_{max} = 0.707$ m/s, $a_{max} = 33.3$ m/s².`, R`Cycloidal: $v_{max} = 2h\omega/\theta_o = 0.90$ m/s, $a_{max} = 2\pi h\omega^2/\theta_o^2 = 42.4$ m/s².`], ans: 'SHM 0.707 m/s and 33.3 m/s²; cycloidal 0.90 m/s and 42.4 m/s²' },
      { m: 4, q: R`Two gears of 20 and 40 teeth, module 5, $20^\circ$, addendum 1 module. Find the path of contact, arc of contact and contact ratio.`, steps: [R`Path of approach $= 12.65$ mm, path of recess $= 11.49$ mm.`, R`Path $= 24.14$ mm, arc $= 25.69$ mm.`, R`Contact ratio $= 25.69/(5\pi)$.`], ans: '1.64' },
      { m: 4, q: R`An epicyclic train has sun 30, planet 20 and ring 70 teeth. The ring is fixed and the sun turns at 1000 rpm. Find the arm and planet speeds by tabulation.`, steps: [R`Ring: $y - (3/7)x = 0$. Sun: $x + y = 1000$.`, R`$x = 700$, $y = 300$.`, R`Planet $= y - 1.5x = -750$ rpm.`], ans: 'Arm 300 rpm; planet 750 rpm in the opposite direction' },
    ],
  },
  formulas: [
    { m: 1, h: 'Mobility and Grashof', rows: [['Kutzbach', R`F = 3(n-1) - 2j - h`], ['Grübler (F = 1)', R`3n - 2j - 4 = 0`], ['Chain test', R`l = 2p - 4,\ j = \tfrac32 l - 2`], ['Grashof', R`s + l \le p + q`], ['Transmission angle', R`\cos\mu = \frac{b^2 + c^2 - a^2 - d^2 + 2ad\cos\theta}{2bc}`]] },
    { m: 1, h: 'Straight line and steering', rows: [['Peaucellier', R`OC\cdot OP = L^2 - s^2`], ['Steering condition', R`\cot\phi - \cot\theta = c/b`], ['Davis gear', R`\tan\alpha = c/2b`], ['Elliptical trammel', R`\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1`], ['Scotch yoke', R`x = r\cos\theta`]] },
    { m: 2, h: 'Velocity', rows: [['Relative velocity', R`\vec v_B = \vec v_A + \vec v_{BA},\ v_{BA} = \omega\cdot AB`], ['Number of ICs', R`N = \frac{n(n-1)}{2}`], ['Velocity from IC', R`v = \omega\cdot r_{IC}`], ['Four-bar ω₃', R`\omega_3 = \frac{a\omega_2\sin(\theta_4 - \theta_2)}{b\sin(\theta_3 - \theta_4)}`], ['Four-bar ω₄', R`\omega_4 = \frac{a\omega_2\sin(\theta_2 - \theta_3)}{c\sin(\theta_4 - \theta_3)}`], ['Piston velocity', R`v \approx \omega r(\sin\theta + \tfrac{\sin 2\theta}{2n})`]] },
    { m: 2, h: 'Acceleration', rows: [['Centripetal', R`a^r = \frac{v_{BA}^2}{AB}`], ['Tangential', R`a^t = \alpha\cdot AB`], ['Coriolis', R`a_c = 2v\omega`], ['Piston acceleration', R`a \approx \omega^2 r(\cos\theta + \tfrac{\cos 2\theta}{n})`], ['Rod angular velocity', R`\omega_c \approx \frac{\omega\cos\theta}{n}`]] },
    { m: 3, h: 'Synthesis', rows: [['Chebyshev spacing', R`x_j = \frac{x_s + x_f}{2} - \frac{x_f - x_s}{2}\cos\frac{(2j-1)\pi}{2n}`], ['Angle mapping', R`\theta_j = \theta_s + \frac{x_j - x_s}{x_f - x_s}\Delta\theta`], ['Freudenstein', R`K_1\cos\phi - K_2\cos\theta + K_3 = \cos(\theta - \phi)`], ['Constants', R`K_1 = \frac{d}{a},\ K_2 = \frac{d}{c},\ K_3 = \frac{a^2 - b^2 + c^2 + d^2}{2ac}`]] },
    { m: 3, h: 'Cams', rows: [['Uniform velocity', R`v = h\omega/\theta_o`], ['Uniform acceleration', R`v_{max} = \frac{2h\omega}{\theta_o},\ a = \frac{4h\omega^2}{\theta_o^2}`], ['SHM', R`v_{max} = \frac{\pi h\omega}{2\theta_o},\ a_{max} = \frac{\pi^2 h\omega^2}{2\theta_o^2}`], ['Cycloidal', R`v_{max} = \frac{2h\omega}{\theta_o},\ a_{max} = \frac{2\pi h\omega^2}{\theta_o^2}`], ['Prime circle', R`r_p = r_b + r_r`]] },
    { m: 4, h: 'Gear geometry and contact', rows: [['Module', R`m = d/T`], ['Circular pitch', R`p_c = \pi m`], ['Base circle', R`d_b = d\cos\phi`], ['Path of contact', R`\sqrt{R_A^2 - R^2\cos^2\phi} + \sqrt{r_A^2 - r^2\cos^2\phi} - (R + r)\sin\phi`], ['Arc of contact', R`\text{path}/\cos\phi`], ['Contact ratio', R`\text{arc}/p_c`], ['Sliding velocity', R`v_s = (\omega_1 + \omega_2)x`]] },
    { m: 4, h: 'Interference and trains', rows: [['Max wheel addendum radius', R`\sqrt{R^2 + r(r + 2R)\sin^2\phi}`], ['Min teeth (rack)', R`t = \frac{2A_w}{\sin^2\phi}`], ['Min teeth (wheel)', R`T = \frac{2A_w}{\sqrt{1 + \frac1G(\frac1G + 2)\sin^2\phi} - 1}`], ['Compound train', R`\frac{N_{last}}{N_1} = \frac{\prod T_{driver}}{\prod T_{driven}}`], ['Epicyclic', R`\frac{N_S - N_A}{N_R - N_A} = -\frac{T_R}{T_S}`], ['Ring teeth', R`T_R = T_S + 2T_P`]] },
  ],
};
})();
