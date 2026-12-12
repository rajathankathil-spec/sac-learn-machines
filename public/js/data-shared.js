/* Content shared by both subjects (topics that appear in both syllabi) */
(() => {
const R = String.raw;
const SH = {};

SH.dof = {
  title: 'Degrees of Freedom and Grashof’s Law',
  sum: 'How many inputs a mechanism needs (Kutzbach and Grübler), when one link can rotate fully (Grashof), and how well force passes through a four-bar chain (transmission angle and mechanical advantage).',
  chips: ['Mobility', 'Kutzbach criterion', 'Grübler criterion', "Grashof's law", 'Transmission angle', 'Mechanical advantage'],
  anims: ['dof', 'fourbar'],
  take: [
    R`Degrees of freedom (mobility) is the number of independent inputs needed to fix the position of every link.`,
    R`Kutzbach for planar mechanisms: $F = 3(n-1) - 2j - h$, where $n$ counts links including the frame, $j$ lower pairs and $h$ higher pairs.`,
    R`$F = 1$ means a constrained mechanism, $F = 0$ a structure, $F < 0$ a superstructure, and $F > 1$ needs that many inputs.`,
    R`Grübler's criterion for $F = 1$ with lower pairs only: $3n - 2j - 4 = 0$.`,
    R`Grashof: if $s + l \le p + q$, at least one link can make a full revolution relative to the others.`,
    R`The transmission angle $\mu$ is between coupler and output link. Keep it between about $40^\circ$ and $140^\circ$.`,
  ],
  body: R`
<h2>Degrees of freedom</h2>
<p>A free rigid body in a plane has three degrees of freedom: two translations and one rotation. Joining links with pairs removes freedoms. A <b>lower pair</b> (turning or sliding) removes two, and a <b>higher pair</b> (cam, gear tooth contact) removes one. Fixing one link as the frame removes three more.</p>
<div class="eq">$$F = 3(n-1) - 2j - h \qquad\text{(Kutzbach)}$$</div>
<table><tr><th>F</th><th>Meaning</th><th>Example</th></tr>
<tr><td>$F = 1$</td><td>Constrained mechanism: one input drives everything</td><td>Four-bar chain, slider-crank</td></tr>
<tr><td>$F = 2$</td><td>Two inputs needed</td><td>Five-bar chain</td></tr>
<tr><td>$F = 0$</td><td>Structure: no relative motion</td><td>Three links pinned into a triangle</td></tr>
<tr><td>$F &lt; 0$</td><td>Statically indeterminate (superstructure)</td><td>Triangle with a redundant member</td></tr></table>
<h3>Grübler's criterion</h3>
<p>For mechanisms with one degree of freedom and lower pairs only, put $F = 1$ and $h = 0$ in Kutzbach:</p>
<div class="eq">$$3n - 2j - 4 = 0$$</div>
<p>So a four-bar ($n = 4$, $j = 4$) satisfies it, and so does a Watt or Stephenson six-bar ($n = 6$, $j = 7$).</p>
<div class="warn"><b>Counting traps.</b> When three links meet at one pin, it counts as <b>two</b> binary joints (in general, $k$ links at one joint count as $k - 1$ joints). A roller follower adds a redundant freedom (the roller spinning on its own pin), so subtract it from $F$.</div>
<h2>Grashof's law</h2>
<p>Call the shortest link $s$, the longest $l$, and the other two $p$ and $q$.</p>
<div class="eq">$$s + l \le p + q \;\Rightarrow\; \text{at least one link can rotate fully}$$</div>
<table><tr><th>Grashof chain: which link is fixed?</th><th>Mechanism obtained</th></tr>
<tr><td>A link next to the shortest one</td><td>Crank-rocker (crank-lever): the shortest link is the crank</td></tr>
<tr><td>The shortest link itself</td><td>Double crank (drag link)</td></tr>
<tr><td>The link opposite the shortest</td><td>Double rocker: the coupler makes full turns</td></tr></table>
<p>If $s + l &gt; p + q$ the chain is non-Grashof, and every inversion is a <b>triple rocker</b>. If $s + l = p + q$ it is a <b>change-point</b> mechanism, where all links can line up and the motion becomes uncertain.</p>
<h2>Transmission angle and mechanical advantage</h2>
<p>The transmission angle $\mu$ is the angle between the coupler $b$ and the output link $c$:</p>
<div class="eq">$$\cos\mu = \frac{b^2 + c^2 - a^2 - d^2 + 2ad\cos\theta}{2bc}$$</div>
<p>Force reaches the output best when $\mu = 90^\circ$. Below about $40^\circ$, friction can jam the linkage.</p>
<p><b>Mechanical advantage</b> (ignoring friction) is the output torque over the input torque, which equals the input speed over the output speed:</p>
<div class="eq">$$MA = \frac{T_4}{T_2} = \frac{\omega_2}{\omega_4}$$</div>
<p>At the <b>toggle positions</b>, where the crank and coupler are collinear, $\omega_4 = 0$ and the mechanical advantage becomes infinite. Toggle clamps and stone crushers use this.</p>`,
  ex: [
    { q: R`A planar mechanism has 6 links, 7 lower pairs and no higher pairs. Find its degrees of freedom.`, steps: [R`Kutzbach: $F = 3(n-1) - 2j - h$.`, R`$F = 3(6-1) - 2(7) - 0 = 15 - 14$.`], ans: R`$F = 1$: a constrained mechanism (Watt or Stephenson six-bar).` },
    { q: R`A four-bar chain has frame 60 mm, crank 30 mm, coupler 70 mm and rocker 50 mm. Classify it.`, steps: [R`$s = 30$, $l = 70$, so $s + l = 100$. $p + q = 60 + 50 = 110$.`, R`$100 &lt; 110$, so the chain is Grashof.`, R`The shortest link (30) is next to the fixed frame.`], ans: R`A crank-rocker mechanism, in which the 30 mm crank rotates fully.` },
  ],
  flash: [
    [R`Kutzbach criterion`, R`$F = 3(n-1) - 2j - h$`], [R`Grübler's criterion`, R`$3n - 2j - 4 = 0$ for $F = 1$ with lower pairs only`], [R`What does $F = 0$ mean?`, R`A structure: no relative motion is possible.`],
    [R`State Grashof's law`, R`If $s + l \le p + q$, at least one link can make a complete revolution.`], [R`Grashof chain with the shortest link fixed`, R`Double crank (drag link) mechanism.`],
    [R`Transmission angle`, R`The angle between the coupler and the output link. Ideally $90^\circ$; keep it within about $40^\circ$ to $140^\circ$.`], [R`Toggle position`, R`Crank and coupler are collinear, $\omega_4 = 0$, and the mechanical advantage is infinite.`],
  ],
  quiz: [
    { q: R`A mechanism has $n = 5$ and $j = 5$ (lower pairs only). What is $F$?`, o: ['0', '1', '2', '3'], a: 2, e: R`$F = 3(4) - 2(5) = 2$, so it needs two inputs, like a five-bar chain.` },
    { q: R`Links of 20, 50, 40 and 45 mm form a chain. It is:`, o: ['Grashof', 'Non-Grashof', 'Change-point', 'A structure'], a: 0, e: R`$s + l = 70 \le p + q = 85$, so it is Grashof.` },
    { q: R`In a Grashof chain, fixing the link opposite the shortest gives:`, o: ['Crank-rocker', 'Double crank', 'Double rocker', 'Triple rocker'], a: 2, e: 'The coupler (the shortest link) still turns fully, but both links on the frame only rock.' },
    { q: R`Mechanical advantage of a four-bar is infinite when:`, o: ['$\mu = 90^\circ$', 'Crank and coupler are collinear', 'Coupler and rocker are perpendicular', 'The crank is vertical'], a: 1, e: R`At toggle the output speed is zero, so $MA = \omega_2/\omega_4 \to \infty$.` },
  ],
};

SH.steering = {
  title: 'Steering Gear: Davis and Ackermann',
  sum: 'For a car to turn without skidding, all four wheel axes must meet at one point. Davis gear meets this exactly with sliding pairs; Ackermann gear nearly meets it with turning pairs only.',
  chips: ['Condition for correct steering', 'Davis steering gear', 'Ackermann steering gear', 'Instantaneous centre'],
  anims: ['steering'],
  take: [
    R`Correct steering needs the axes of all four wheels to meet at one point on the rear axle line.`,
    R`Condition: $\cot\phi - \cot\theta = \dfrac{c}{b}$, where $\theta$ is the inner wheel angle, $\phi$ the outer, $c$ the distance between pivots and $b$ the wheelbase.`,
    R`Davis gear uses sliding pairs. It is exact in every position, with $\tan\alpha = \dfrac{c}{2b}$.`,
    R`Ackermann gear uses only turning pairs. It is exact in only three positions: straight ahead and one turn each way.`,
    R`Ackermann is preferred in practice because turning pairs wear less than sliding pairs.`,
  ],
  body: R`
<h2>Condition for correct steering</h2>
<p>When a vehicle turns, each wheel should roll without side slip. That happens only if the axes of all four wheels pass through a single point $I$ (the instantaneous centre) on the line of the rear axle. The inner front wheel must therefore turn through a <b>larger</b> angle $\theta$ than the outer wheel $\phi$.</p>
<div class="eq">$$\cot\phi - \cot\theta = \frac{c}{b}$$</div>
<p>Here $c$ is the distance between the front stub-axle pivots and $b$ is the wheelbase.</p>
<h2>Davis steering gear</h2>
<p>Two arms on the stub axles are joined by a cross link that slides in guides parallel to the front axle. Because it has <b>sliding pairs</b>, it can meet the condition exactly at every angle:</p>
<div class="eq">$$\tan\alpha = \frac{c}{2b}$$</div>
<p>where $\alpha$ is the angle of each arm to the vehicle's long axis. Its weakness is that the sliding members wear, so the steering soon develops play.</p>
<h2>Ackermann steering gear</h2>
<p>A trapezium of four links: the front axle, two short track arms and a tie rod. It has <b>turning pairs only</b>. It satisfies the condition exactly in just three positions, but the error in between is small. Its durability is why nearly all road vehicles use it.</p>
<table><tr><th></th><th>Davis</th><th>Ackermann</th></tr><tr><td>Pairs</td><td>Sliding</td><td>Turning only</td></tr><tr><td>Accuracy</td><td>Exact at all angles</td><td>Exact at three positions</td></tr><tr><td>Position</td><td>In front of the front axle</td><td>Behind the front axle</td></tr><tr><td>Wear</td><td>High</td><td>Low</td></tr></table>`,
  ex: [{ q: R`A car has wheelbase 2.8 m and pivot distance 1.2 m. (a) Find the Davis arm angle. (b) If the inner wheel turns through $30^\circ$, what should the outer wheel turn through?`, steps: [R`(a) $\tan\alpha = c/2b = 1.2/5.6 = 0.2143 \Rightarrow \alpha = 12.09^\circ$.`, R`(b) $\cot\phi = \cot 30^\circ + c/b = 1.7321 + 0.4286 = 2.1607$.`, R`$\phi = \cot^{-1}(2.1607) = 24.84^\circ$.`], ans: R`$\alpha = 12.09^\circ$; outer wheel angle $\phi = 24.84^\circ$.` }],
  flash: [[R`Condition for correct steering`, R`$\cot\phi - \cot\theta = c/b$`], [R`Davis gear: arm angle`, R`$\tan\alpha = c/2b$`], [R`Why is Ackermann preferred over Davis?`, R`It uses only turning pairs, which wear less than sliding pairs.`], [R`How many positions does Ackermann steer correctly?`, R`Three: straight ahead, and one turn to each side.`]],
  quiz: [{ q: R`The Davis steering gear is exact because it uses:`, o: ['Only turning pairs', 'Sliding pairs', 'Higher pairs', 'Gears'], a: 1, e: 'Its sliding pairs let it follow the condition at every angle.' }, { q: R`In correct steering, the inner wheel turns through an angle that is:`, o: ['Smaller than the outer wheel', 'Equal to the outer wheel', 'Larger than the outer wheel', 'Zero'], a: 2, e: R`The inner wheel follows a tighter circle, so $\theta &gt; \phi$.` }],
};

SH.camTypes = {
  title: 'Cams and Followers: Types and Terminology',
  sum: 'A cam is a higher-pair mechanism that turns rotation into a precisely timed follower motion. Classify cams and followers, and learn the vocabulary used to draw their profiles.',
  chips: ['Disc, cylindrical and wedge cams', 'Knife-edge, roller and flat-faced followers', 'Radial and offset', 'Base, prime and pitch circles', 'Pressure angle'],
  anims: ['cam'],
  take: [
    R`A cam and follower form a higher pair, with line or point contact.`,
    R`Cam types: radial (disc or plate), cylindrical, wedge or translating, conical and spherical.`,
    R`Follower types by contact surface: knife edge, roller, flat-faced (mushroom) and spherical.`,
    R`Radial follower: its axis passes through the cam centre. Offset follower: its axis is displaced by $e$.`,
    R`Base circle: smallest circle on the cam profile. Prime circle: smallest circle on the pitch curve, equal to base radius plus roller radius.`,
    R`Pressure angle: the angle between the normal at the contact point and the follower's direction of motion. Keep it below about $30^\circ$.`,
  ],
  body: R`
<h2>Classifying cams</h2>
<ul><li><b>Radial, disc or plate cam:</b> the follower moves perpendicular to the cam axis. This is the most common type, found in IC engine valve trains.</li>
<li><b>Cylindrical cam:</b> a groove cut on a cylinder moves the follower parallel to the cam axis.</li>
<li><b>Wedge or translating cam:</b> the cam itself reciprocates.</li>
<li><b>Spherical and conical cams</b> are used for special motions.</li></ul>
<h2>Classifying followers</h2>
<table><tr><th>Basis</th><th>Types</th></tr>
<tr><td>Contact surface</td><td>Knife edge (high wear, rarely used), roller (less friction), flat-faced or mushroom (high side thrust is avoided), spherical</td></tr>
<tr><td>Motion</td><td>Reciprocating (translating) or oscillating</td></tr>
<tr><td>Path of motion</td><td>Radial (axis through the cam centre) or offset (axis displaced by $e$)</td></tr></table>
<h2>Cam terminology</h2>
<ul><li><b>Trace point:</b> the reference point on the follower. It is the knife edge itself, or the centre of the roller.</li>
<li><b>Pitch curve:</b> the path of the trace point relative to the cam.</li>
<li><b>Base circle:</b> the smallest circle, centred on the cam axis, that touches the cam profile.</li>
<li><b>Prime circle:</b> the smallest circle that touches the pitch curve. For a roller follower, $r_{prime} = r_{base} + r_{roller}$.</li>
<li><b>Pressure angle:</b> the angle between the direction of follower motion and the normal to the pitch curve. A large pressure angle produces side thrust and can jam a translating follower.</li>
<li><b>Pitch point:</b> the point on the pitch curve with the maximum pressure angle.</li>
<li><b>Lift or stroke:</b> the maximum follower displacement $h$.</li>
<li><b>Angles of action:</b> outstroke (ascent) $\theta_o$, dwell $\delta$ and return (descent) $\theta_r$.</li></ul>`,
  ex: [],
  flash: [[R`Prime circle radius for a roller follower`, R`Base circle radius plus roller radius.`], [R`Pressure angle`, R`The angle between the normal to the pitch curve and the direction of follower motion.`], [R`Why are knife-edge followers rarely used?`, R`Point contact causes rapid wear.`], [R`Offset follower`, R`A follower whose axis is displaced from the cam centre by a distance $e$.`]],
  quiz: [{ q: R`For a roller follower, the prime circle radius equals:`, o: ['Base circle radius', 'Base radius plus roller radius', 'Base radius minus roller radius', 'Lift'], a: 1, e: 'The trace point is the roller centre, one roller radius outside the cam surface.' }, { q: R`A large pressure angle mainly causes:`, o: ['Faster motion', 'Side thrust and possible jamming', 'Less wear', 'Smaller cam'], a: 1, e: 'Much of the force pushes the follower sideways against its guide.' }],
};

SH.camMotion = {
  title: 'Follower Motions: Displacement, Velocity and Acceleration',
  sum: 'Uniform velocity, uniform acceleration and retardation, simple harmonic and cycloidal motion compared through their s, v and a diagrams.',
  chips: ['Uniform velocity', 'Uniform acceleration and retardation', 'Simple harmonic motion', 'Cycloidal motion', 'Jerk'],
  anims: ['cam'],
  take: [
    R`Uniform velocity has infinite acceleration at the start and end of the stroke, so it is used only with modified ends.`,
    R`Uniform acceleration and retardation (parabolic): $v_{max} = \dfrac{2h\omega}{\theta_o}$, $a = \dfrac{4h\omega^2}{\theta_o^2}$.`,
    R`SHM: $v_{max} = \dfrac{\pi h\omega}{2\theta_o}$, $a_{max} = \dfrac{\pi^2 h\omega^2}{2\theta_o^2}$. It has finite jumps in acceleration at the ends.`,
    R`Cycloidal: $v_{max} = \dfrac{2h\omega}{\theta_o}$, $a_{max} = \dfrac{2\pi h\omega^2}{\theta_o^2}$. Acceleration is zero at the ends, which makes it best at high speed.`,
    R`$\theta_o$ is the outstroke angle in radians and $\omega$ the cam speed in rad/s.`,
  ],
  body: R`
<h2>The displacement diagram</h2>
<p>The horizontal axis is cam angle (0 to $360^\circ$); the vertical axis is follower lift $s$. It is drawn in four parts: outstroke, dwell, return stroke and dwell. The follower's velocity and acceleration are found by differentiating with respect to time, using $d\theta = \omega\,dt$.</p>
<h2>The four standard motions</h2>
<table><tr><th>Motion</th><th>Displacement during outstroke</th><th>$v_{max}$</th><th>$a_{max}$</th></tr>
<tr><td>Uniform velocity</td><td>$s = h\,\theta/\theta_o$</td><td>$h\omega/\theta_o$</td><td>Infinite at the ends</td></tr>
<tr><td>Uniform acceleration and retardation</td><td>Two parabolas meeting at mid-stroke</td><td>$2h\omega/\theta_o$</td><td>$4h\omega^2/\theta_o^2$</td></tr>
<tr><td>Simple harmonic</td><td>$s = \dfrac{h}{2}\left(1 - \cos\dfrac{\pi\theta}{\theta_o}\right)$</td><td>$\dfrac{\pi h\omega}{2\theta_o}$</td><td>$\dfrac{\pi^2 h\omega^2}{2\theta_o^2}$</td></tr>
<tr><td>Cycloidal</td><td>$s = h\left(\dfrac{\theta}{\theta_o} - \dfrac{1}{2\pi}\sin\dfrac{2\pi\theta}{\theta_o}\right)$</td><td>$2h\omega/\theta_o$</td><td>$2\pi h\omega^2/\theta_o^2$</td></tr></table>
<h3>Drawing SHM</h3>
<p>Draw a semicircle with diameter $h$ and divide it into equal parts (say six). Divide the outstroke angle into the same number of parts. Project each point on the semicircle across to its angle line, and join the points to get the cosine curve.</p>
<h3>Drawing uniform acceleration</h3>
<p>Divide the outstroke angle into an even number of parts. In the first half, the lift grows in the ratio 1, 4, 9 (squares). Construct this by dividing a vertical line at the start in the ratio 1 : 3 : 5 and drawing radiating lines.</p>
<div class="tip"><b>Which to choose?</b> Cycloidal motion has no sudden change of acceleration (finite jerk), so high-speed cams such as engine valve cams use it or a close relative. SHM is easy to draw but has acceleration jumps at the ends of a stroke that meets a dwell.</div>`,
  ex: [{ q: R`A cam turns at 300 rpm and lifts a follower 30 mm with SHM during $120^\circ$ of rotation. Find the maximum velocity and acceleration of the follower during the outstroke.`, steps: [R`$\omega = 2\pi(300)/60 = 31.42$ rad/s and $\theta_o = 120^\circ = 2.094$ rad.`, R`$v_{max} = \dfrac{\pi h \omega}{2\theta_o} = \dfrac{\pi(0.03)(31.42)}{2(2.094)} = 0.707$ m/s.`, R`$a_{max} = \dfrac{\pi^2 h\omega^2}{2\theta_o^2} = \dfrac{9.87(0.03)(987)}{2(4.386)} = 33.3$ m/s².`], ans: R`$v_{max} = 0.707$ m/s, $a_{max} = 33.3$ m/s². With cycloidal motion they would be 0.90 m/s and 42.4 m/s².` }],
  flash: [[R`$v_{max}$ for SHM follower`, R`$\pi h\omega/(2\theta_o)$`], [R`$a_{max}$ for SHM follower`, R`$\pi^2 h\omega^2/(2\theta_o^2)$`], [R`Acceleration for uniform acceleration and retardation`, R`$4h\omega^2/\theta_o^2$`], [R`$a_{max}$ for cycloidal motion`, R`$2\pi h\omega^2/\theta_o^2$, and zero at the ends of the stroke`], [R`Which follower motion is best for high-speed cams?`, R`Cycloidal: its acceleration is continuous, so jerk is finite.`]],
  quiz: [{ q: R`Which follower motion produces infinite acceleration at the start of the stroke?`, o: ['SHM', 'Uniform velocity', 'Cycloidal', 'Uniform acceleration'], a: 1, e: 'Velocity jumps from zero to a constant instantly, so acceleration is infinite there.' }, { q: R`For the same lift and angle, which motion has the lowest maximum velocity?`, o: ['SHM', 'Cycloidal', 'Uniform acceleration', 'They are equal'], a: 0, e: R`SHM gives $\pi/2 \approx 1.57$ $h\omega/\theta_o$; the other two give $2h\omega/\theta_o$.` }, { q: R`The acceleration at the start and end of a cycloidal stroke is:`, o: ['Maximum', 'Infinite', 'Zero', 'Negative maximum'], a: 2, e: 'This is why cycloidal motion is smoothest.' }],
};

SH.camProfile = {
  title: 'Graphical Cam Profile Synthesis',
  sum: 'Draw the cam profile by holding the cam still and rotating the follower the opposite way. This works for knife-edge and roller followers, with or without offset.',
  chips: ['Kinematic inversion', 'Knife-edge follower', 'Roller follower', 'Offset follower', 'Pitch curve'],
  anims: ['cam'],
  take: [
    R`Principle of inversion: fix the cam and rotate the follower round it in the opposite direction.`,
    R`Knife edge: the profile is the curve through the successive knife-edge positions.`,
    R`Roller: first draw the pitch curve (roller centres). The profile is the inner envelope of roller circles drawn on it.`,
    R`Offset follower: draw an offset circle of radius $e$. The follower axis stays tangent to it in every inverted position.`,
    R`Use the displacement diagram to set the lift at each angle division.`,
  ],
  body: R`
<h2>The method of inversion</h2>
<p>Instead of turning the cam, imagine the cam fixed and the follower carried round it in the <b>opposite</b> sense, while also rising and falling by the lift from the displacement diagram. The trace point then traces the pitch curve.</p>
<h3>Knife-edge follower, radial</h3>
<ol><li>Draw the displacement diagram, dividing outstroke and return into equal angle parts (for example, $10^\circ$ or $15^\circ$ each).</li>
<li>Draw the base circle with radius $r_b$.</li>
<li>Draw radial lines at the same angle divisions, measured <b>opposite</b> to the cam's rotation.</li>
<li>Along each radial line, mark $r_b + s$, using the lift $s$ from the diagram.</li>
<li>Join the points with a smooth curve. During dwells this is an arc of constant radius.</li></ol>
<h3>Roller follower</h3>
<p>Repeat the steps above using the <b>prime circle</b> ($r_b + r_r$). This gives the pitch curve. Draw roller circles centred on it, then draw a smooth curve tangent to the inner side of all the circles. That curve is the cam profile.</p>
<h3>Offset follower</h3>
<p>Draw an offset circle of radius $e$ round the cam centre. Divide it into the angle steps and draw tangents to it at each step. These tangents replace the radial lines, and the lift is measured along them from the base or prime circle.</p>
<div class="tip">In the animation, choose <b>Roller</b> and move the <b>Offset e</b> slider. The profile is recomputed point by point by exactly this inversion method.</div>`,
  ex: [{ q: R`Outline the steps to draw the profile for a radial knife-edge follower. Base circle 30 mm; rise of 25 mm with SHM in $120^\circ$; dwell $60^\circ$; return with SHM in $90^\circ$; dwell for the rest. The cam turns clockwise.`, steps: [R`Draw the displacement diagram: a $120^\circ$ SHM rise (semicircle of diameter 25 mm divided into 6 parts), a $60^\circ$ flat, a $90^\circ$ SHM fall, and a $90^\circ$ flat.`, R`Draw the 30 mm base circle. Draw radial lines anticlockwise (opposite to the cam) at $20^\circ$ steps over the $120^\circ$ rise and $15^\circ$ steps over the $90^\circ$ return.`, R`Along each line mark $30 + s$ mm, with $s$ taken from the diagram.`, R`Join the points smoothly. Draw arcs of radius 55 mm during the dwell after the rise and 30 mm during the final dwell.`], ans: 'A smooth profile with the 25 mm lift peaking at the end of the 120° rise.' }],
  flash: [[R`Principle used to draw cam profiles`, R`Kinematic inversion: fix the cam and rotate the follower the opposite way.`], [R`How is a roller follower's cam profile obtained?`, R`Draw the pitch curve from the prime circle, then the inner envelope of roller circles centred on it.`], [R`Offset follower: what replaces the radial lines?`, R`Tangents to the offset circle of radius $e$.`]],
  quiz: [{ q: R`To draw a cam profile, the follower is rotated:`, o: ['In the same direction as the cam', 'Opposite to the cam rotation', 'Not at all', 'At double speed'], a: 1, e: 'Inversion: fix the cam and rotate the follower the opposite way.' }],
};

SH.gearTerms = {
  title: 'Gears: Classification and Terminology',
  sum: 'Spur, helical, bevel and worm gears, and the vocabulary of a gear tooth: pitch circle, module, addendum, dedendum, pressure angle and backlash.',
  chips: ['Spur, helical, bevel, worm', 'Pitch circle and module', 'Addendum and dedendum', 'Circular pitch', 'Pressure angle', 'Backlash'],
  anims: ['gearmesh'],
  take: [
    R`Parallel shafts use spur or helical gears; intersecting shafts use bevel gears; non-intersecting, non-parallel shafts use worm or spiral gears.`,
    R`Module $m = d/T$ (mm). Circular pitch $p_c = \pi m$. Diametral pitch $P_d = T/d = 1/m$.`,
    R`Standard full-depth teeth: addendum $= 1m$, dedendum $= 1.25m$, clearance $= 0.25m$.`,
    R`Pressure angle $\phi$ (usually $20^\circ$) is the angle between the line of action and the common tangent at the pitch point.`,
    R`Base circle diameter $d_b = d\cos\phi$. The involute profile starts from the base circle.`,
    R`Backlash is the tooth space minus the mating tooth thickness, measured on the pitch circle.`,
  ],
  body: R`
<h2>Classification</h2>
<table><tr><th>Shaft arrangement</th><th>Gear types</th><th>Notes</th></tr>
<tr><td>Parallel</td><td>Spur, helical, double helical (herringbone), rack and pinion</td><td>Helical teeth engage gradually, so they run quieter but produce axial thrust</td></tr>
<tr><td>Intersecting</td><td>Bevel (straight or spiral), mitre gears (1 : 1)</td><td>Pitch surfaces are cones</td></tr>
<tr><td>Non-intersecting, non-parallel</td><td>Worm and worm wheel, spiral (crossed helical), hypoid</td><td>Worm drives give high reduction and can be self-locking</td></tr></table>
<p>Gears are also classed by peripheral speed (low below 3 m/s, medium 3 to 15 m/s, high above 15 m/s) and by type of mesh (external, internal, rack).</p>
<h2>Gear tooth terminology</h2>
<ul><li><b>Pitch circle:</b> an imaginary circle that would roll without slip on the pitch circle of the mating gear. Its diameter is $d = mT$.</li>
<li><b>Pitch point:</b> the point where the two pitch circles touch.</li>
<li><b>Module:</b> $m = d/T$ in mm. Standard values include 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10 and 12.</li>
<li><b>Circular pitch:</b> $p_c = \pi d/T = \pi m$. Two gears mesh only if their pitch (module) is equal.</li>
<li><b>Addendum:</b> the radial height of the tooth above the pitch circle ($1m$). <b>Dedendum</b> is the depth below it ($1.25m$).</li>
<li><b>Addendum circle</b> $d_a = d + 2m$; <b>dedendum (root) circle</b> $d_f = d - 2.5m$.</li>
<li><b>Clearance:</b> dedendum minus addendum $= 0.25m$. <b>Working depth</b> $= 2m$. <b>Whole depth</b> $= 2.25m$.</li>
<li><b>Tooth thickness</b> on the pitch circle $= \pi m/2$. <b>Face width</b> is the tooth length along the axis.</li>
<li><b>Pressure angle</b> $\phi$: $14\tfrac{1}{2}^\circ$, $20^\circ$ or $25^\circ$. A larger angle gives stronger teeth and fewer teeth before interference, but more bearing load.</li>
<li><b>Backlash:</b> a small gap that allows for lubrication, thermal expansion and manufacturing error.</li></ul>
<h3>Helical, bevel and worm terms</h3>
<ul><li>Helical: helix angle $\psi$, normal pitch $p_n = p_c\cos\psi$, normal module $m_n = m\cos\psi$.</li>
<li>Bevel: pitch cone angle; the shaft angle is the sum of the two pitch cone angles.</li>
<li>Worm: lead = number of starts × axial pitch; lead angle $\lambda$; velocity ratio = teeth on wheel ÷ starts on worm.</li></ul>`,
  ex: [{ q: R`A spur gear has 40 teeth and module 5 mm. Find its pitch circle diameter, circular pitch, addendum circle diameter, root circle diameter and tooth thickness.`, steps: [R`$d = mT = 5 \times 40 = 200$ mm.`, R`$p_c = \pi m = 15.71$ mm.`, R`$d_a = d + 2m = 210$ mm; $d_f = d - 2.5m = 187.5$ mm.`, R`Tooth thickness $= \pi m/2 = 7.85$ mm.`], ans: R`$d = 200$, $p_c = 15.71$, $d_a = 210$, $d_f = 187.5$, $t = 7.85$ (all in mm).` }],
  flash: [[R`Module`, R`$m = d/T$ (pitch diameter ÷ number of teeth), in mm`], [R`Circular pitch`, R`$p_c = \pi m$`], [R`Addendum and dedendum (full depth)`, R`$1m$ and $1.25m$`], [R`Base circle diameter`, R`$d_b = d\cos\phi$`], [R`Backlash`, R`Tooth space minus mating tooth thickness on the pitch circle.`], [R`Gears for non-intersecting perpendicular shafts`, R`Worm and worm wheel.`]],
  quiz: [{ q: R`A gear has 30 teeth and module 4 mm. Its pitch diameter is:`, o: ['7.5 mm', '34 mm', '120 mm', '94.2 mm'], a: 2, e: R`$d = mT = 4 \times 30 = 120$ mm.` }, { q: R`Helical gears are preferred over spur gears because they:`, o: ['Have no axial thrust', 'Run more smoothly and quietly', 'Are cheaper', 'Need no lubrication'], a: 1, e: 'Their teeth engage gradually along the face.' }, { q: R`Clearance for standard full-depth teeth equals:`, o: ['0.157m', '0.25m', '1m', '1.25m'], a: 1, e: R`$1.25m - 1m = 0.25m$.` }],
};

SH.gearLaw = {
  title: 'Law of Gearing, Path and Arc of Contact',
  sum: 'Why gears keep a constant speed ratio, involute against cycloidal profiles, and how to work out the path of contact, arc of contact and contact ratio.',
  chips: ['Law of gearing', 'Involute and cycloidal profiles', 'Path of contact', 'Arc of contact', 'Contact ratio', 'Sliding velocity'],
  anims: ['gearmesh'],
  take: [
    R`Law of gearing: the common normal at the point of contact must always pass through a fixed pitch point $P$. Then $\omega_1/\omega_2 = T_2/T_1$ is constant.`,
    R`Involute teeth satisfy the law even if the centre distance changes slightly. Cycloidal teeth do not.`,
    R`Path of contact $= \sqrt{R_A^2 - R^2\cos^2\phi} + \sqrt{r_A^2 - r^2\cos^2\phi} - (R + r)\sin\phi$.`,
    R`Arc of contact = path of contact ÷ $\cos\phi$.`,
    R`Contact ratio = arc of contact ÷ circular pitch. It should exceed 1, and is usually 1.2 to 1.8.`,
    R`Sliding velocity $= (\omega_1 + \omega_2) \times$ distance of the contact point from $P$.`,
  ],
  body: R`
<h2>Law of gearing</h2>
<p>For two gears to transmit a <b>constant angular velocity ratio</b>, the common normal at the point of contact between two teeth must always pass through a fixed point $P$ on the line of centres. $P$ is the pitch point.</p>
<div class="eq">$$\frac{\omega_1}{\omega_2} = \frac{O_2P}{O_1P} = \frac{r_2}{r_1} = \frac{T_2}{T_1}$$</div>
<h2>Involute against cycloidal teeth</h2>
<table><tr><th></th><th>Involute</th><th>Cycloidal</th></tr>
<tr><td>Pressure angle</td><td>Constant throughout engagement</td><td>Varies from maximum to zero</td></tr>
<tr><td>Centre distance error</td><td>Velocity ratio unaffected</td><td>Velocity ratio changes</td></tr>
<tr><td>Manufacture</td><td>Easy: straight-sided rack cutter</td><td>Difficult</td></tr>
<tr><td>Interference</td><td>Possible with few teeth</td><td>Does not occur</td></tr>
<tr><td>Contact</td><td>Convex with convex</td><td>Convex with concave: less wear</td></tr></table>
<h2>Path of contact</h2>
<p>Contact begins where the <b>wheel's</b> addendum circle cuts the line of action at $K$, and ends where the <b>pinion's</b> addendum circle cuts it at $L$. With wheel pitch radius $R$, pinion pitch radius $r$, and addendum radii $R_A$ and $r_A$:</p>
<div class="eq">$$KP = \sqrt{R_A^2 - R^2\cos^2\phi} - R\sin\phi \quad(\text{path of approach})$$
$$PL = \sqrt{r_A^2 - r^2\cos^2\phi} - r\sin\phi \quad(\text{path of recess})$$
$$KL = KP + PL$$</div>
<div class="eq">$$\text{Arc of contact} = \frac{KL}{\cos\phi},\qquad \text{Contact ratio} = \frac{\text{Arc of contact}}{\pi m}$$</div>
<p>A contact ratio of 1.6 means two pairs of teeth are in contact 60% of the time and one pair 40% of the time.</p>
<h3>Velocity of sliding</h3>
<p>At a contact point a distance $x$ from $P$, the teeth slide on each other at $v_s = (\omega_1 + \omega_2)\,x$ for external gears, or $(\omega_1 - \omega_2)\,x$ for internal gears. Sliding is zero only at the pitch point.</p>`,
  ex: [{ q: R`Two spur gears with 20 and 40 teeth, module 5 mm, a $20^\circ$ pressure angle and a standard 1 module addendum mesh together. Find the path of contact, arc of contact and contact ratio.`, steps: [R`$r = 50$ mm, $R = 100$ mm, $r_A = 55$ mm, $R_A = 105$ mm.`, R`$KP = \sqrt{105^2 - (100\cos 20^\circ)^2} - 100\sin 20^\circ = 46.85 - 34.20 = 12.65$ mm.`, R`$PL = \sqrt{55^2 - (50\cos 20^\circ)^2} - 50\sin 20^\circ = 28.59 - 17.10 = 11.49$ mm.`, R`Path $KL = 24.14$ mm. Arc $= 24.14/\cos 20^\circ = 25.69$ mm.`, R`Contact ratio $= 25.69/(\pi \times 5) = 1.64$.`], ans: R`Path 24.14 mm, arc 25.69 mm, contact ratio 1.64.` }],
  flash: [[R`State the law of gearing`, R`The common normal at the point of contact always passes through a fixed pitch point.`], [R`Arc of contact`, R`Path of contact ÷ $\cos\phi$`], [R`Contact ratio`, R`Arc of contact ÷ circular pitch. It should be greater than 1.`], [R`Where is sliding velocity zero?`, R`At the pitch point.`], [R`Main advantage of involute teeth`, R`The velocity ratio is unaffected by small changes in centre distance.`]],
  quiz: [{ q: R`Contact begins where the line of action is cut by the addendum circle of the:`, o: ['Pinion', 'Wheel (driven gear)', 'Base circle', 'Pitch circle'], a: 1, e: 'When the pinion drives, the wheel tip first touches the pinion flank, so contact starts at the wheel addendum circle.' }, { q: R`A contact ratio below 1 means:`, o: ['Smooth running', 'Moments when no teeth are in contact', 'Interference', 'High efficiency'], a: 1, e: 'Continuous transmission is lost, so the gears run with shock.' }],
};

SH.trains = {
  title: 'Gear Trains',
  sum: 'Simple, compound, reverted and epicyclic gear trains. Speed ratios, and the tabulation method for planetary trains.',
  chips: ['Simple train', 'Idler gears', 'Compound train', 'Reverted train', 'Epicyclic (planetary)', 'Tabulation method'],
  anims: ['geartrain'],
  take: [
    R`Simple train: $N_1/N_n = T_n/T_1$. Idlers change the direction of rotation but not the ratio.`,
    R`Compound train: $\dfrac{N_{last}}{N_{first}} = \dfrac{\text{product of driving teeth}}{\text{product of driven teeth}}$.`,
    R`Reverted train: the first and last gears are coaxial, so $r_1 + r_2 = r_3 + r_4$.`,
    R`In an epicyclic train the axis of at least one gear (the planet) moves round another.`,
    R`Tabulation: fix the arm and turn the sun by $+x$; then add $y$ to every member. Use the given conditions to solve for $x$ and $y$.`,
    R`Torque balance: $T_{in} + T_{out} + T_{fixed} = 0$.`,
  ],
  body: R`
<h2>Simple gear train</h2>
<p>Each shaft carries one gear. For $n$ gears in a row:</p>
<div class="eq">$$\frac{N_1}{N_n} = \frac{T_n}{T_1}$$</div>
<p>Intermediate gears are <b>idlers</b>. They bridge a large centre distance and set the direction of rotation: an odd number of gears makes the first and last turn the same way.</p>
<h2>Compound gear train</h2>
<p>Two or more gears are keyed to one intermediate shaft. This gives a large reduction in a small space.</p>
<div class="eq">$$\text{Train value} = \frac{N_{last}}{N_1} = \frac{T_1 \times T_3 \times T_5 \cdots}{T_2 \times T_4 \times T_6 \cdots}$$</div>
<p>A <b>reverted</b> train has its first and last gears on the same axis. With equal modules, $T_1 + T_2 = T_3 + T_4$. It is used in lathe back gears and clock hands.</p>
<h2>Epicyclic (planetary) train</h2>
<p>The members are the sun $S$, one or more planets $P$ carried on an arm or carrier $A$, and an internal ring (annulus) $R$. For a simple planetary train, $T_R = T_S + 2T_P$.</p>
<h3>Tabulation method</h3>
<table><tr><th>Step</th><th>Arm</th><th>Sun $S$</th><th>Planet $P$</th><th>Ring $R$</th></tr>
<tr><td>Arm fixed, sun turns $+1$</td><td>0</td><td>$+1$</td><td>$-T_S/T_P$</td><td>$-T_S/T_R$</td></tr>
<tr><td>Arm fixed, sun turns $+x$</td><td>0</td><td>$x$</td><td>$-xT_S/T_P$</td><td>$-xT_S/T_R$</td></tr>
<tr><td>Add $+y$ to all</td><td>$y$</td><td>$x + y$</td><td>$y - xT_S/T_P$</td><td>$y - xT_S/T_R$</td></tr></table>
<p>Now apply the given conditions, for example "ring fixed" means $y - xT_S/T_R = 0$ and "sun turns at 1000 rpm" means $x + y = 1000$. Solve for $x$ and $y$.</p>
<h3>Algebraic (relative velocity) method</h3>
<div class="eq">$$\frac{N_S - N_A}{N_R - N_A} = -\frac{T_R}{T_S}$$</div>
<h3>Torques</h3>
<p>For a train in equilibrium running at steady speed, $T_1 + T_2 + T_3 = 0$ (input, output and holding torque) and $T_1N_1 + T_2N_2 + T_3N_3 = 0$ (power balance).</p>
<div class="tip">Epicyclic trains give large reductions in a compact, coaxial package. They are used in automatic gearboxes, the differentials of cars, hoists and wrist watches.</div>`,
  ex: [
    { q: R`In an epicyclic train the sun has 30 teeth, each planet 20 and the fixed ring 70. The sun turns at 1000 rpm. Find the arm speed.`, steps: [R`Check: $T_R = T_S + 2T_P = 30 + 40 = 70$. ✓`, R`Tabulation: ring speed $= y - x(30/70) = 0 \Rightarrow y = 0.4286x$.`, R`Sun speed $= x + y = 1000 \Rightarrow 1.4286x = 1000 \Rightarrow x = 700$, $y = 300$.`, R`Arm speed $= y = 300$ rpm, in the same direction as the sun.`], ans: R`$N_A = 300$ rpm, which equals $N_S\,T_S/(T_S + T_R)$.` },
    { q: R`A compound train has gears of 20 and 25 teeth driving 60 and 75 teeth. The input turns at 900 rpm. Find the output speed.`, steps: [R`Train value $= \dfrac{20 \times 25}{60 \times 75} = \dfrac{500}{4500} = \dfrac{1}{9}$.`, R`$N_{out} = 900/9 = 100$ rpm.`], ans: '100 rpm, a reduction of 9 : 1.' },
  ],
  flash: [[R`Effect of an idler gear`, R`It changes the direction of rotation, not the speed ratio.`], [R`Train value of a compound train`, R`Product of driving teeth ÷ product of driven teeth.`], [R`Reverted gear train`, R`First and last gears are coaxial; $T_1 + T_2 = T_3 + T_4$ for equal modules.`], [R`Teeth on the ring of a simple planetary train`, R`$T_R = T_S + 2T_P$`], [R`Torque balance in an epicyclic train`, R`$T_{in} + T_{out} + T_{fixed} = 0$`]],
  quiz: [{ q: R`Three gears in a simple train have 20, 50 and 40 teeth. If gear 1 turns at 400 rpm, gear 3 turns at:`, o: ['160 rpm', '200 rpm', '800 rpm', '1000 rpm'], a: 1, e: R`$N_3 = N_1 T_1/T_3 = 400(20/40) = 200$ rpm; the idler does not matter.` }, { q: R`Sun 20 teeth, ring 60 teeth, ring fixed, sun 800 rpm. The arm turns at:`, o: ['200 rpm', '266.7 rpm', '400 rpm', '600 rpm'], a: 0, e: R`$N_A = N_S T_S/(T_S + T_R) = 800 \times 20/80 = 200$ rpm.` }, { q: R`A gear train whose input and output shafts are coaxial is called:`, o: ['Simple', 'Reverted', 'Idler', 'Bevel'], a: 1, e: 'Reverted trains bring the drive back to the same axis.' }],
};

SH.velrel = {
  title: 'Velocity Analysis: the Relative Velocity Method',
  sum: 'Velocity polygons for four-bar and slider-crank mechanisms: start from a known velocity, add each relative velocity perpendicular to its link, and read off every unknown.',
  chips: ['Absolute and relative velocity', 'Velocity of a point on a link', 'Velocity polygon', 'Velocity image', 'Rubbing velocity'],
  anims: ['velpoly'],
  take: [
    R`The velocity of B relative to A on a rigid link is perpendicular to AB, with magnitude $\omega \cdot AB$.`,
    R`Vector equation: $\vec v_B = \vec v_A + \vec v_{BA}$.`,
    R`A velocity polygon starts at a pole $o$ (all fixed points), and each link's relative velocity is drawn perpendicular to that link.`,
    R`Velocity image: any point on a link appears in the polygon in proportion to its position, for example the midpoint of $ab$.`,
    R`Angular velocity of a link $= v_{rel}/\text{link length}$. Its sense follows from the direction of the relative velocity.`,
    R`Rubbing velocity at a pin $= |\omega_1 \mp \omega_2| \times r_{pin}$ (subtract when the links turn the same way, add when they turn opposite ways).`,
  ],
  body: R`
<h2>Relative velocity on a rigid link</h2>
<p>Two points A and B on a rigid link cannot approach or separate, so their relative velocity must be <b>perpendicular</b> to AB:</p>
<div class="eq">$$v_{BA} = \omega_{AB}\cdot AB, \qquad \vec v_{BA} \perp AB$$</div>
<h2>Drawing a velocity polygon (slider-crank)</h2>
<ol><li>Draw the configuration diagram to scale.</li>
<li>Choose a pole $o$, which represents every fixed point.</li>
<li>From $o$, draw $oa = v_A = \omega_2 \cdot OA$ perpendicular to OA, in the direction of rotation.</li>
<li>From $a$, draw a line perpendicular to AB (this carries $v_{BA}$).</li>
<li>From $o$, draw a line parallel to the line of stroke ($v_B$ is along the guide).</li>
<li>Their intersection is $b$. Then $ob = v_B$, $ab = v_{BA}$, and $\omega_{AB} = ab/AB$.</li></ol>
<h3>Four-bar chain</h3>
<p>Same idea: $oa \perp O_2A$ is known. $b$ lies on a line through $a$ perpendicular to AB and on a line through $o$ perpendicular to $O_4B$.</p>
<h3>Analytical check: the position vector loop</h3>
<p>For a four-bar, write $a e^{i\theta_2} + b e^{i\theta_3} = d + c e^{i\theta_4}$. Differentiating and taking imaginary parts gives:</p>
<div class="eq">$$\omega_3 = \frac{a\,\omega_2\sin(\theta_4 - \theta_2)}{b\sin(\theta_3 - \theta_4)}, \qquad \omega_4 = \frac{a\,\omega_2\sin(\theta_2 - \theta_3)}{c\sin(\theta_4 - \theta_3)}$$</div>
<h3>Slider-crank approximation</h3>
<p>With $n = l/r$, piston velocity $v_P \approx \omega r\left(\sin\theta + \dfrac{\sin 2\theta}{2n}\right)$ and connecting rod angular velocity $\omega_{c} \approx \dfrac{\omega\cos\theta}{n}$.</p>
<h3>Velocity image</h3>
<p>If C is a point on link AB, then $c$ divides $ab$ in the same ratio, $ac/ab = AC/AB$. For a triangular link ABC, the triangle $abc$ in the polygon is similar to ABC, rotated through $90^\circ$.</p>`,
  ex: [{ q: R`In a four-bar chain the frame $O_2O_4 = 300$ mm, crank $O_2A = 100$ mm, coupler $AB = 250$ mm and rocker $O_4B = 200$ mm. The crank turns at 10 rad/s and is at $60^\circ$. Find $v_B$, $\omega_3$ and $\omega_4$.`, steps: [R`$v_A = \omega_2 \cdot O_2A = 10 \times 0.1 = 1.0$ m/s, perpendicular to $O_2A$.`, R`From the configuration: $\theta_3 = 26.5^\circ$ and $\theta_4 = 97.6^\circ$ (by drawing, or from $B$ as a circle intersection).`, R`$\omega_3 = \dfrac{a\omega_2\sin(\theta_4 - \theta_2)}{b\sin(\theta_3 - \theta_4)} = \dfrac{0.1(10)\sin 37.6^\circ}{0.25\sin(-71.0^\circ)} = -2.58$ rad/s (clockwise).`, R`$\omega_4 = \dfrac{a\omega_2\sin(\theta_2 - \theta_3)}{c\sin(\theta_4 - \theta_3)} = \dfrac{1.0\sin 33.5^\circ}{0.2\sin 71.0^\circ} = 2.92$ rad/s (anticlockwise).`, R`$v_B = \omega_4 \cdot O_4B = 2.92 \times 0.2 = 0.583$ m/s; $v_{BA} = 2.58 \times 0.25 = 0.645$ m/s.`], ans: R`$v_B = 0.583$ m/s, $\omega_3 = 2.58$ rad/s clockwise, $\omega_4 = 2.92$ rad/s anticlockwise.` }],
  flash: [[R`Direction of the relative velocity of two points on a rigid link`, R`Perpendicular to the line joining them.`], [R`Velocity image`, R`A point on a link divides the polygon side in the same ratio as it divides the link.`], [R`Rubbing velocity at a pin`, R`$|\omega_1 \mp \omega_2| \times r_{pin}$ (subtract when the links turn the same way, add when opposite)`], [R`Approximate piston velocity`, R`$\omega r(\sin\theta + \sin 2\theta/2n)$`]],
  quiz: [{ q: R`In a velocity polygon, all fixed points are represented by:`, o: ['Separate points', 'The pole $o$', 'Lines at infinity', 'The crank end'], a: 1, e: 'Fixed points have zero velocity, so they all sit at the pole.' }, { q: R`The relative velocity of two points on a rigid link is:`, o: ['Along the link', 'Perpendicular to the link', 'Zero', 'At 45° to the link'], a: 1, e: 'The distance between them cannot change, so there is no component along the link.' }],
};

SH.accel = {
  title: 'Acceleration Analysis and the Coriolis Component',
  sum: 'Centripetal and tangential components, acceleration polygons for four-bar and slider-crank, and the 2vω Coriolis term for a slider on a rotating link.',
  chips: ['Centripetal component', 'Tangential component', 'Acceleration polygon', 'Coriolis component', 'Crank and slotted lever', 'Whitworth mechanism'],
  anims: ['velpoly', 'coriolis'],
  take: [
    R`The acceleration of B relative to A has two parts: centripetal $\dfrac{v_{BA}^2}{AB}$ directed from B towards A, and tangential $\alpha \cdot AB$ perpendicular to AB.`,
    R`Solve velocities first, because the centripetal terms need them.`,
    R`Polygon: $\vec a_B = \vec a_A + \vec a^{\,r}_{BA} + \vec a^{\,t}_{BA}$, with the known parts drawn first.`,
    R`Coriolis: a slider moving at $v$ along a link rotating at $\omega$ has an extra $2v\omega$ term, perpendicular to the link.`,
    R`Coriolis direction: rotate the sliding velocity vector $90^\circ$ in the sense of $\omega$.`,
    R`Slider-crank: $a_P \approx \omega^2 r\left(\cos\theta + \dfrac{\cos 2\theta}{n}\right)$.`,
  ],
  body: R`
<h2>Components of acceleration</h2>
<p>When B moves on a circle about A (relative to A), its relative acceleration splits into:</p>
<div class="eq">$$a^r_{BA} = \omega^2\cdot AB = \frac{v_{BA}^2}{AB}\;(\text{towards A}), \qquad a^t_{BA} = \alpha\cdot AB\;(\perp AB)$$</div>
<h2>Acceleration polygon: slider-crank</h2>
<ol><li>Find all velocities first.</li>
<li>From pole $o'$, draw $o'a' = \omega^2 r$ parallel to AO, pointing towards O. For uniform crank rotation there is no tangential part.</li>
<li>From $a'$, draw the centripetal part $v_{BA}^2/AB$ parallel to BA (pointing towards A). Through its end, draw a line perpendicular to AB for the unknown tangential part.</li>
<li>From $o'$, draw a line parallel to the line of stroke. Where it meets the previous line is $b'$.</li>
<li>Then $o'b' = a_B$ and $\alpha_{AB} = a^t_{BA}/AB$.</li></ol>
<h2>Coriolis component</h2>
<p>When a block slides with velocity $v$ along a link that is itself rotating at $\omega$, the block's acceleration relative to the coincident point on the link has an extra component:</p>
<div class="eq">$$a_{c} = 2v\omega$$</div>
<p>It is perpendicular to the link. Its direction is found by rotating the sliding velocity vector through $90^\circ$ in the direction of $\omega$. It appears in mechanisms with a slider on a rotating link: the crank and slotted lever, the Whitworth quick return, and the oscillating cylinder engine.</p>
<div class="tip"><b>For the crank and slotted lever:</b> $\vec a_{P\,(crank)} = \vec a_{Q\,(lever)} + \vec a_{slide} + 2v\omega_{lever}$. Here $\vec a_{slide}$ is along the slot, and the Coriolis term is perpendicular to it.</div>
<h3>Whitworth quick return</h3>
<p>This is the second inversion of the slider-crank (crank fixed). The slotted link rotates fully but not uniformly, so the cutting stroke is slow and the return quick. The analysis needs the Coriolis term at the sliding block, exactly as for the crank and slotted lever.</p>`,
  ex: [
    { q: R`In a slider-crank the crank is 150 mm and the connecting rod 600 mm. The crank turns at 300 rpm and is at $45^\circ$ from inner dead centre. Find the piston velocity and acceleration, and the angular acceleration of the rod.`, steps: [R`$\omega = 31.42$ rad/s, $v_A = \omega r = 4.71$ m/s, $n = 4$.`, R`From the polygon (or exactly): $v_B = 3.93$ m/s. Rod: $\omega_{AB} = 5.64$ rad/s, so $v_{BA} = 3.39$ m/s.`, R`Approximate check: $v \approx \omega r(\sin 45^\circ + \sin 90^\circ/8) = 3.92$ m/s.`, R`$a_A = \omega^2 r = 148.0$ m/s². Centripetal part for the rod: $v_{BA}^2/AB = 3.39^2/0.6 = 19.1$ m/s².`, R`Closing the polygon: $a_B = 105.3$ m/s² and $a^t_{BA} = 102.9$ m/s², so $\alpha_{AB} = 102.9/0.6 = 171.5$ rad/s².`, R`Approximate: $a \approx \omega^2 r(\cos 45^\circ + \cos 90^\circ/4) = 104.7$ m/s².`], ans: R`$v_P = 3.93$ m/s, $a_P = 105.3$ m/s², $\alpha_{rod} = 171.5$ rad/s².` },
    { q: R`A block slides outward at 1.5 m/s along a link rotating at 4 rad/s. Find the Coriolis acceleration.`, steps: [R`$a_c = 2v\omega = 2 \times 1.5 \times 4$.`, R`Its direction is perpendicular to the link: the outward sliding velocity rotated $90^\circ$ in the sense of $\omega$.`], ans: R`$12$ m/s², perpendicular to the link.` },
  ],
  flash: [[R`Centripetal component of relative acceleration`, R`$v_{BA}^2/AB$, directed from B towards A`], [R`Tangential component`, R`$\alpha\cdot AB$, perpendicular to AB`], [R`Coriolis component`, R`$2v\omega$, perpendicular to the link`], [R`How do you find the direction of the Coriolis component?`, R`Rotate the sliding velocity vector $90^\circ$ in the sense of $\omega$.`], [R`Approximate piston acceleration`, R`$\omega^2 r(\cos\theta + \cos 2\theta/n)$`]],
  quiz: [{ q: R`The Coriolis component appears when:`, o: ['A link rotates uniformly', 'A point slides on a rotating link', 'Two gears mesh', 'A link translates'], a: 1, e: 'It needs both sliding along the link and rotation of the link.' }, { q: R`A slider moves at 2 m/s along a link turning at 5 rad/s. The Coriolis acceleration is:`, o: ['10 m/s²', '20 m/s²', '2.5 m/s²', '50 m/s²'], a: 1, e: R`$2v\omega = 2(2)(5) = 20$ m/s².` }],
};

window.SHARED = SH;
})();
