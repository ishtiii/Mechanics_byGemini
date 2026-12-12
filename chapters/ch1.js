window.BOOK_CHAPTERS.ch1 = String.raw`
<article class="chapter" id="ch1">
  <header class="chapter-header">
    <p class="chapter-unit">Unit I · Resnick, Halliday &amp; Krane (5th Ed., Vol. 1)</p>
    <h2 class="chapter-title">1. Mechanics &amp; Universal Gravitation</h2>
  </header>

  <p class="chapter-lead">
    Classical mechanics answers two linked questions: <em>how</em> objects move through space (kinematics) and <em>why</em> their motion changes under forces (dynamics). Extending Newton's laws from straight lines to curved trajectories, conservation theorems, and inverse-square gravitational fields unites falling terrestrial projectiles with orbiting planets and satellites.
  </p>

  <div class="objectives-box">
    <span class="box-label">Chapter 1 Learning Objectives</span>
    <ul>
      <li>Decompose 2D position, velocity, and acceleration into Cartesian and tangential/normal components, and apply Galilean relative velocity transformations.</li>
      <li>Derive the parabolic projectile trajectory, flight time, peak height, range, and complementary-angle symmetry.</li>
      <li>Formulate free-body diagrams using Newton's laws for friction, connected Atwood/incline systems, and variable-mass rockets.</li>
      <li>Apply the Work–Energy Theorem, conservative potential energy, linear momentum conservation, and 1D/2D collision equations.</li>
      <li>Prove angular momentum conservation and planar orbits for central forces, derive the Shell Theorem, and prove all three of Kepler's laws.</li>
    </ul>
  </div>

  <div class="must">
    <h3 class="mh">Chapter 1 Core Blueprint (Must-Know)</h3>
    <ul>
      <li><strong>2D &amp; Circular Kinematics:</strong> $\vec{r}(t) = x(t)\hat{i} + y(t)\hat{j}$, $\vec{v} = \frac{d\vec{r}}{dt}$, $\vec{a} = a_t\hat{T} + a_c\hat{N}$ where $a_t = \frac{dv}{dt}$ and $a_c = \frac{v^2}{R} = \omega^2 R$.</li>
      <li><strong>Projectile Motion:</strong> $y = x\tan\theta_0 - \frac{gx^2}{2v_0^2\cos^2\theta_0}$; $T = \frac{2v_0\sin\theta_0}{g}$; $H = \frac{v_0^2\sin^2\theta_0}{2g}$; $R = \frac{v_0^2\sin 2\theta_0}{g}$.</li>
      <li><strong>Newton's Laws &amp; Momentum:</strong> $\vec{F}_{\text{net}} = \frac{d\vec{p}}{dt} = m\vec{a} + \vec{v}\frac{dm}{dt}$; Impulse $\vec{J} = \int \vec{F}\,dt = \Delta\vec{p}$.</li>
      <li><strong>Work–Energy &amp; Collisions:</strong> $W_{\text{net}} = \Delta K$; $F_x = -\frac{dU}{dx}$; elastic collision relative speed reversal $v_{1i} - v_{2i} = -(v_{1f} - v_{2f})$.</li>
      <li><strong>Gravitation &amp; Kepler's Laws:</strong> $\vec{F}_g = -\frac{GMm}{r^2}\hat{r}$, $V(r) = -\frac{GM}{r}$, $v_o = \sqrt{\frac{GM}{r}}$, $v_e = \sqrt{\frac{2GM}{R}}$, $\frac{dA}{dt} = \frac{L}{2m}$, $T^2 = \frac{4\pi^2}{GM}a^3$, $E = -\frac{GMm}{2a}$.</li>
    </ul>
  </div>

  <!-- 1.1 MOTION IN ONE & TWO DIMENSIONS -->
  <section class="section-block" id="s1-1">
    <div class="section-head-row">
      <h3 class="section-title">1.1 Motion in One &amp; Two Dimensions</h3>
    </div>
    <p class="bridge">
      When a particle moves along a curved trajectory in a plane, its instantaneous velocity vector is always tangent to the path, while its acceleration splits cleanly into a tangential rate of speed change and a normal rate of turning.
    </p>

    <details class="book-details">
      <summary>Symbol Glossary — Section 1.1</summary>
      <ul>
        <li>$\vec{r}(t) = x(t)\hat{i} + y(t)\hat{j}$ — instantaneous position vector ($\text{m}$)</li>
        <li>$\vec{v}(t) = \frac{d\vec{r}}{dt} = v_x\hat{i} + v_y\hat{j}$ — instantaneous velocity ($\text{m s}^{-1}$)</li>
        <li>$\vec{a}(t) = \frac{d\vec{v}}{dt} = a_x\hat{i} + a_y\hat{j}$ — instantaneous acceleration ($\text{m s}^{-2}$)</li>
        <li>$a_t = \frac{dv}{dt}$ — tangential acceleration; $a_c = \frac{v^2}{R} = \omega^2 R$ — centripetal (normal) acceleration</li>
      </ul>
    </details>

    <h3>1D Kinematics Refresher &amp; 2D Cartesian Independence</h3>
    <p>
      In one dimension with variable acceleration $a_x(t)$, velocity and position follow by direct integration: $v_x(t) = v_{0x} + \int_0^t a_x(t')\,dt'$ and $x(t) = x_0 + \int_0^t v_x(t')\,dt'$. When acceleration $\vec{a} = a_x\hat{i} + a_y\hat{j}$ is constant in 2D, the $x$- and $y$-motions decouple completely while sharing the common parameter $t$:
    </p>
    $$\begin{aligned}
      v_x &= v_{0x} + a_x t, & x &= x_0 + v_{0x}t + \tfrac{1}{2}a_x t^2, & v_x^2 &= v_{0x}^2 + 2a_x(x - x_0) \\
      v_y &= v_{0y} + a_y t, & y &= y_0 + v_{0y}t + \tfrac{1}{2}a_y t^2, & v_y^2 &= v_{0y}^2 + 2a_y(y - y_0)
    \end{aligned}$$

    <div class="env-derivation">
      <span class="proof-title">Derivation 1.1 — Tangential and Centripetal Acceleration in Circular Motion:</span>
      Consider a particle moving on a circle of radius $R$ with angular coordinate $\theta(t)$:
      $$\vec{r}(t) = R\cos\theta(t)\,\hat{i} + R\sin\theta(t)\,\hat{j}$$
      Differentiating once with $\omega = \frac{d\theta}{dt}$ gives velocity $\vec{v} = R\omega(-\sin\theta\,\hat{i} + \cos\theta\,\hat{j}) = v\hat{T}$, where $v = R\omega$ and $\hat{T}$ is the unit tangent vector. Differentiating a second time with $\alpha = \frac{d\omega}{dt}$:
      $$\vec{a} = \frac{d\vec{v}}{dt} = R\alpha(-\sin\theta\,\hat{i} + \cos\theta\,\hat{j}) - R\omega^2(\cos\theta\,\hat{i} + \sin\theta\,\hat{j}) = a_t\hat{T} + a_c\hat{N}$$
      where $\hat{N} = -\hat{r}$ points radially inward toward the circle's center, $a_t = R\alpha = \frac{dv}{dt}$, and $a_c = R\omega^2 = \frac{v^2}{R}$. Total acceleration magnitude is $a = \sqrt{a_t^2 + a_c^2}$. <span class="qed">$\blacksquare$</span>
    </div>

    <div class="key">
      <strong>Galilean Relative Velocity Transformation:</strong> If reference frame $B$ moves at velocity $\vec{v}_{BG}$ relative to ground $G$, then a particle $P$ moving at $\vec{v}_{PB}$ relative to $B$ has ground velocity $\vec{v}_{PG} = \vec{v}_{PB} + \vec{v}_{BG}$. Differentiating gives $\vec{a}_{PG} = \vec{a}_{PB} + \vec{a}_{BG}$, so all inertial frames ($\vec{a}_{BG} = 0$) measure identical accelerations.
    </div>

    <div class="example-box">
      <div class="example-head">Example 1.1 — Non-Uniform Circular Acceleration</div>
      <p><span class="example-step-label">Problem:</span> A car enters a circular test track of radius $R = 80.0\text{ m}$ at speed $v_0 = 10.0\text{ m s}^{-1}$ and accelerates tangentially at a constant rate $a_t = 1.50\text{ m s}^{-2}$. Find the magnitude of its total acceleration $t = 4.00\text{ s}$ later.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        1. Speed at $t = 4.00\text{ s}$: $v = v_0 + a_t t = 10.0 + (1.50)(4.00) = 16.0\text{ m s}^{-1}$.<br>
        2. Centripetal acceleration: $a_c = \frac{v^2}{R} = \frac{(16.0)^2}{80.0} = \frac{256}{80.0} = 3.20\text{ m s}^{-2}$.<br>
        3. Total acceleration: $a = \sqrt{a_t^2 + a_c^2} = \sqrt{(1.50)^2 + (3.20)^2} = \sqrt{2.25 + 10.24} = \sqrt{12.49} \approx 3.53\text{ m s}^{-2}$.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 1.2 — Crossing a Flowing River (2D Relative Motion)</div>
      <p><span class="example-step-label">Problem:</span> A river of width $d = 240\text{ m}$ flows due east at $v_{RG} = 3.0\text{ m s}^{-1}$. A boat capable of $v_{BR} = 5.0\text{ m s}^{-1}$ in still water heads due north across the river. Find (a) crossing time, (b) downstream drift, and (c) the heading angle upstream needed to land directly north.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        (a) Northward component is $v_y = 5.0\text{ m s}^{-1} \implies t = \frac{d}{v_y} = \frac{240}{5.0} = 48.0\text{ s}$.<br>
        (b) Eastward drift: $\Delta x = v_{RG} t = (3.0)(48.0) = 144\text{ m}$ east.<br>
        (c) To cancel drift, steer west of north by angle $\phi$ such that $v_{BR}\sin\phi = v_{RG} \implies \sin\phi = \frac{3.0}{5.0} = 0.60 \implies \phi = 36.9^\circ$ west of north.</p>
    </div>
  </section>

  <!-- 1.2 PROJECTILE MOTION -->
  <section class="section-block" id="s1-2">
    <div class="section-head-row">
      <h3 class="section-title">1.2 Projectile Motion</h3>
    </div>
    <p class="bridge">
      Neglecting air resistance, a projectile is a 2D particle moving with $a_x = 0$ and $a_y = -g$. Horizontal inertia carries it forward at constant $v_x$ while gravity bends its path into an exact parabola.
    </p>

    <figure class="fig">
      <svg viewBox="0 0 480 175" role="img" aria-label="Projectile trajectory diagram showing launch angle, peak height H, horizontal range R, and velocity vectors">
        <line x1="36" y1="142" x2="445" y2="142" class="a"/>
        <line x1="36" y1="142" x2="36" y2="16" class="a"/>
        <text x="436" y="156" class="tm">x</text>
        <text x="22" y="24" class="tm">y</text>
        <path d="M 36 142 Q 230 -10, 424 142" class="c"/>
        <line x1="36" y1="142" x2="108" y2="86" class="c2"/>
        <polygon points="108,86 98,88 103,95" class="p2"/>
        <text x="86" y="79" class="t">v₀</text>
        <text x="68" y="133" class="tm">θ₀</text>
        <line x1="230" y1="66" x2="230" y2="142" class="d"/>
        <circle cx="230" cy="66" r="3.5" class="p"/>
        <line x1="230" y1="66" x2="290" y2="66" class="c2"/>
        <polygon points="290,66 282,62 282,70" class="p2"/>
        <text x="236" y="108" class="t">H</text>
        <text x="232" y="55" class="tm">v_min = v₀ cos θ₀ (v_y = 0)</text>
        <text x="215" y="159" class="t">Range R</text>
      </svg>
      <figcaption>Fig. 1.1 — Parabolic projectile trajectory: horizontal velocity $v_x = v_0\cos\theta_0$ remains invariant throughout flight.</figcaption>
    </figure>

    <div class="env-derivation">
      <span class="proof-title">Derivation 1.2 — Trajectory Equation, Flight Time, Peak Height &amp; Horizontal Range:</span>
      Place the origin at launch: $x_0 = y_0 = 0$, $v_{0x} = v_0\cos\theta_0$, $v_{0y} = v_0\sin\theta_0$. Parametric coordinates are:
      $$x(t) = (v_0\cos\theta_0)t, \qquad y(t) = (v_0\sin\theta_0)t - \frac{1}{2}gt^2$$
      Eliminating $t = \frac{x}{v_0\cos\theta_0}$ gives the Cartesian equation of the parabolic trajectory:
      $$y(x) = x\tan\theta_0 - \frac{g x^2}{2v_0^2\cos^2\theta_0}$$
      <ul>
        <li><strong>Time of Flight ($T$):</strong> Setting $y(T) = 0$ ($T > 0$) yields $(v_0\sin\theta_0)T - \frac{1}{2}gT^2 = 0 \implies T = \frac{2v_0\sin\theta_0}{g}$.</li>
        <li><strong>Maximum Height ($H$):</strong> Setting $v_y = v_0\sin\theta_0 - gt_{\text{peak}} = 0 \implies t_{\text{peak}} = \frac{v_0\sin\theta_0}{g} = \frac{T}{2}$. Substituting into $y(t)$:
          $$H = (v_0\sin\theta_0)\left(\frac{v_0\sin\theta_0}{g}\right) - \frac{1}{2}g\left(\frac{v_0\sin\theta_0}{g}\right)^2 = \frac{v_0^2\sin^2\theta_0}{2g}$$</li>
        <li><strong>Horizontal Range ($R$):</strong> Evaluating $x(T) = (v_0\cos\theta_0)\left(\frac{2v_0\sin\theta_0}{g}\right) = \frac{v_0^2\sin 2\theta_0}{g}$, maximized when $\sin 2\theta_0 = 1 \implies \theta_0 = 45^\circ$ ($R_{\max} = \frac{v_0^2}{g}$). <span class="qed">$\blacksquare$</span></li>
      </ul>
    </div>

    <div class="key">
      <strong>Complementary Angles &amp; Ratio Identity:</strong> Angles $\theta_0$ and $90^\circ - \theta_0$ yield identical horizontal ranges because $\sin[2(90^\circ - \theta_0)] = \sin(180^\circ - 2\theta_0) = \sin 2\theta_0$. Dividing $H$ by $R$ gives $\frac{H}{R} = \frac{1}{4}\tan\theta_0$.
    </div>

    <p>
      <strong>Projectile on an Inclined Plane <span class="badge-extension">Extension · Beyond Core Syllabus</span>:</strong> Launching up an incline of angle $\beta$ at angle $\alpha$ above the incline sets $a_{x'} = -g\sin\beta$ and $a_{y'} = -g\cos\beta$, giving time of flight $T = \frac{2v_0\sin\alpha}{g\cos\beta}$ and range along the incline $R_{\text{inc}} = \frac{v_0^2}{g\cos^2\beta}[\sin(2\alpha + \beta) - \sin\beta]$, maximized at $\alpha = \frac{\pi}{4} - \frac{\beta}{2}$.
    </p>

    <div class="exam-trap">
      <span class="trap-title">Exam Trap — Kinetic Energy at Maximum Height</span>
      At the top of its trajectory, a projectile's vertical velocity vanishes ($v_y = 0$), <em>not</em> its total speed. Its speed at peak is $v_{\text{peak}} = v_0\cos\theta_0$, so its kinetic energy at peak is $K_{\text{peak}} = K_0\cos^2\theta_0$ (e.g., at $\theta_0 = 60^\circ$, $K_{\text{peak}} = \frac{1}{4}K_0$).
    </div>

    <!-- Interactive Simulation Lab 1.1 -->
    <div class="sim-lab" data-sim="projectile"></div>

    <div class="example-box">
      <div class="example-head">Example 1.3 — Clearing a Wall on a Parabolic Path</div>
      <p><span class="example-step-label">Problem:</span> A ball is kicked from level ground at $v_0 = 25.0\text{ m s}^{-1}$ and $\theta_0 = 37.0^\circ$ ($\sin 37^\circ = 0.602$, $\cos 37^\circ = 0.799$). Does it clear a $4.00\text{ m}$ tall wall located $x = 40.0\text{ m}$ away? ($g = 9.81\text{ m s}^{-2}$).</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Using the trajectory equation directly at $x = 40.0\text{ m}$:
        $$y(40.0) = (40.0)\tan 37^\circ - \frac{(9.81)(40.0)^2}{2(25.0)^2\cos^2 37^\circ} = 40.0(0.7536) - \frac{15696}{1250(0.6384)} = 30.14 - 19.67 = 10.47\text{ m}$$
        Since $10.47\text{ m} > 4.00\text{ m}$, the ball clears the wall by $6.47\text{ m}$.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 1.4 — Elevated Cliff Launch</div>
      <p><span class="example-step-label">Problem:</span> A stone is thrown horizontally at $v_{0x} = 15.0\text{ m s}^{-1}$ from the top of a $44.1\text{ m}$ cliff ($g = 9.80\text{ m s}^{-2}$). Find (a) time to hit the ground and (b) speed just before impact.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        (a) With $v_{0y} = 0$ and $\Delta y = -44.1\text{ m}$: $-44.1 = -\frac{1}{2}(9.80)t^2 \implies t^2 = 9.00 \implies t = 3.00\text{ s}$.<br>
        (b) At impact, $v_x = 15.0\text{ m s}^{-1}$ and $v_y = -gt = -29.4\text{ m s}^{-1}$. Total speed:
        $$v = \sqrt{v_x^2 + v_y^2} = \sqrt{15.0^2 + (-29.4)^2} = \sqrt{225 + 864.36} = \sqrt{1089.36} \approx 33.0\text{ m s}^{-1}$$
        (Sanity check via energy: $\frac{1}{2}v^2 = \frac{1}{2}v_0^2 + gh = 112.5 + 432.18 = 544.68 \implies v = 33.0\text{ m s}^{-1}$).</p>
    </div>
  </section>

  <!-- 1.3 NEWTON'S LAWS OF MOTION -->
  <section class="section-block" id="s1-3">
    <div class="section-head-row">
      <h3 class="section-title">1.3 Newton's Laws of Motion</h3>
    </div>
    <p class="bridge">
      Newton's three laws establish inertial frames, quantify how forces alter momentum, and enforce reciprocal interactions across every contact and field interface in mechanics.
    </p>

    <div class="env-law">
      <div class="env-header"><span>Law 1.1 — Newton's Three Laws of Motion</span></div>
      <div class="env-body">
        1. <strong>Law of Inertia:</strong> In an inertial reference frame, an isolated body maintains constant velocity ($\sum \vec{F}_{\text{ext}} = \vec{0} \iff \vec{v} = \text{const}$).<br>
        2. <strong>Momentum Law:</strong> The net external force on a system equals the time rate of change of its total linear momentum: $\vec{F}_{\text{net}} = \frac{d\vec{p}}{dt}$.<br>
        3. <strong>Action–Reaction:</strong> For any two interacting bodies $A$ and $B$, $\vec{F}_{AB} = -\vec{F}_{BA}$ simultaneously along their line of interaction.
      </div>
    </div>

    <h3>Variable-Mass Dynamics (Rocket Thrust) &amp; Impulse–Momentum</h3>
    <p>
      Expanding $\vec{F}_{\text{ext}} = \frac{d(m\vec{v})}{dt}$ for a rocket ejecting exhaust at relative speed $v_{\text{rel}}$ backward while losing mass at rate $\frac{dm}{dt} < 0$ yields the <strong>rocket equation</strong>:
    </p>
    $$m\frac{dv}{dt} = F_{\text{ext}} + v_{\text{rel}}\left|\frac{dm}{dt}\right| \implies \Delta v = v_{\text{rel}}\ln\!\left(\frac{m_0}{m_f}\right) - gt \quad (\text{vertical launch})$$
    <p>
      Integrating Newton's second law over a short collision interval $[t_1, t_2]$ gives the <strong>Impulse–Momentum Theorem</strong>: $\vec{J} = \int_{t_1}^{t_2} \vec{F}_{\text{net}}\,dt = \Delta\vec{p}$.
    </p>

    <div class="tw">
      <table>
        <thead>
          <tr>
            <th>Mechanical System</th>
            <th>Governing Equations</th>
            <th>Physical Remarks</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Static &amp; Kinetic Friction</strong></td>
            <td>$0 \le f_s \le \mu_s N$; $\;f_k = \mu_k N$ ($\mu_k < \mu_s$)</td>
            <td>$f_s$ adjusts to prevent slip up to $\mu_s N$; $f_k$ opposes sliding.</td>
          </tr>
          <tr>
            <td><strong>Atwood Machine ($m_1 > m_2$)</strong></td>
            <td>$a = \left(\frac{m_1 - m_2}{m_1 + m_2}\right)g$, $\;T = \frac{2m_1 m_2}{m_1 + m_2}g$</td>
            <td>Massless frictionless pulley; $T$ lies strictly between $m_2 g$ and $m_1 g$.</td>
          </tr>
          <tr>
            <td><strong>Rough Incline (angle $\theta$)</strong></td>
            <td>$N = mg\cos\theta$, $\;a = g(\sin\theta - \mu_k\cos\theta)$</td>
            <td>Impending slip down incline occurs at angle of repose $\tan\theta_s = \mu_s$.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="example-box">
      <div class="example-head">Example 1.5 — Connected Blocks on a Rough Incline</div>
      <p><span class="example-step-label">Problem:</span> Block $m_1 = 5.0\text{ kg}$ rests on a $30^\circ$ incline with $\mu_k = 0.20$ and is connected over a frictionless pulley to a hanging mass $m_2 = 4.0\text{ kg}$. Find the acceleration $a$ and string tension $T$ ($g = 9.8\text{ m s}^{-2}$).</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Downslope gravity on $m_1$: $m_1 g\sin 30^\circ = 5.0(9.8)(0.5) = 24.5\text{ N}$.<br>
        Hanging weight: $m_2 g = 4.0(9.8) = 39.2\text{ N} > 24.5\text{ N}$, so $m_2$ descends and $m_1$ slides <em>up</em> the incline.<br>
        Kinetic friction opposes upward motion: $f_k = \mu_k m_1 g\cos 30^\circ = 0.20(5.0)(9.8)(0.866) = 8.49\text{ N}$.<br>
        Equations of motion: $m_2 g - T = m_2 a$ and $T - m_1 g\sin 30^\circ - f_k = m_1 a$. Adding them eliminates $T$:
        $$a = \frac{39.2 - 24.5 - 8.49}{5.0 + 4.0} = \frac{6.21}{9.0} = 0.69\text{ m s}^{-2}$$
        Tension: $T = m_2(g - a) = 4.0(9.8 - 0.69) = 36.4\text{ N}$.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 1.6 — Rocket Thrust at Liftoff</div>
      <p><span class="example-step-label">Problem:</span> A $2000\text{ kg}$ rocket burns fuel at $15\text{ kg s}^{-1}$ with exhaust speed $v_{\text{rel}} = 2400\text{ m s}^{-1}$ relative to the rocket. Calculate (a) upward thrust and (b) initial upward acceleration.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        (a) $F_{\text{thrust}} = v_{\text{rel}}\left|\frac{dm}{dt}\right| = (2400)(15) = 3.60 \times 10^4\text{ N}$.<br>
        (b) Net upward force: $F_{\text{net}} = F_{\text{thrust}} - mg = 36000 - (2000)(9.8) = 16400\text{ N} \implies a = \frac{16400}{2000} = 8.20\text{ m s}^{-2}$.</p>
    </div>
  </section>

  <!-- 1.4 WORK, ENERGY, MOMENTUM & COLLISIONS -->
  <section class="section-block" id="s1-4">
    <div class="section-head-row">
      <h3 class="section-title">1.4 Work, Energy, Momentum &amp; Collisions</h3>
    </div>
    <p class="bridge">
      When forces vary with position or act over brief, violent impacts, integrating Newton's second law over space gives the Work–Energy Theorem, while integrating over time yields Conservation of Linear Momentum.
    </p>

    <div class="env-theorem">
      <div class="env-header"><span>Theorem 1.1 — Work–Energy Theorem &amp; Conservative Forces</span></div>
      <div class="env-body">
        The net work done by all forces acting on a particle equals the change in its kinetic energy $K = \frac{1}{2}mv^2$:
        $$W_{\text{net}} = \int_{\vec{r}_1}^{\vec{r}_2} \vec{F}_{\text{net}}\cdot d\vec{r} = \Delta K = K_2 - K_1$$
        For a conservative force ($\nabla \times \vec{F} = \vec{0}$), $W_c = -\Delta U$ with $\vec{F}_c = -\nabla U$ (in 1D, $F_x = -\frac{dU}{dx}$), so total mechanical energy $E = K + U$ is conserved whenever non-conservative work vanishes ($W_{\text{nc}} = \Delta E$).
      </div>
    </div>

    <h3>Center of Mass &amp; 1D / 2D Collisions</h3>
    <p>
      For a many-particle system of total mass $M = \sum m_i$, the center of mass $\vec{R}_{\text{cm}} = \frac{1}{M}\sum m_i\vec{r}_i$ obeys $\vec{F}_{\text{ext}} = M\vec{A}_{\text{cm}} = \frac{d\vec{P}_{\text{tot}}}{dt}$. Whenever $\vec{F}_{\text{ext}} = \vec{0}$, $\vec{P}_{\text{tot}}$ is strictly conserved in all collisions:
    </p>
    <ul>
      <li><strong>1D Elastic Collision ($K$ and $\vec{P}$ both conserved):</strong> Relative velocity reverses ($v_{1i} - v_{2i} = v_{2f} - v_{1f}$), giving final velocities:
        $$v_{1f} = \left(\frac{m_1 - m_2}{m_1 + m_2}\right)v_{1i} + \left(\frac{2m_2}{m_1 + m_2}\right)v_{2i}, \qquad v_{2f} = \left(\frac{2m_1}{m_1 + m_2}\right)v_{1i} + \left(\frac{m_2 - m_1}{m_1 + m_2}\right)v_{2i}$$</li>
      <li><strong>Inelastic &amp; Coefficient of Restitution ($e$):</strong> $e = \frac{v_{2f} - v_{1f}}{v_{1i} - v_{2i}}$ ($e = 1$ elastic; $0 < e < 1$ partially inelastic; $e = 0$ completely inelastic where bodies stick together with $v_f = \frac{m_1 v_{1i} + m_2 v_{2i}}{m_1 + m_2}$).</li>
      <li><strong>2D Glancing Elastic Collision (Equal Masses, Target at Rest):</strong> If $m_1 = m_2$ and $v_{2i} = 0$, conservation of $\vec{p}$ ($\vec{v}_{1i} = \vec{v}_{1f} + \vec{v}_{2f}$) and $K$ ($v_{1i}^2 = v_{1f}^2 + v_{2f}^2$) forces $\vec{v}_{1f}\cdot\vec{v}_{2f} = 0$, so the two spheres emerge at <strong>$90^\circ$ to each other</strong> ($\theta_1 + \theta_2 = 90^\circ$).</li>
    </ul>

    <div class="example-box">
      <div class="example-head">Example 1.7 — Ballistic Pendulum (Inelastic Capture + Energy Conservation)</div>
      <p><span class="example-step-label">Problem:</span> A $0.020\text{ kg}$ bullet embeds into a $1.98\text{ kg}$ wooden block suspended by strings of length $L = 1.5\text{ m}$. The block swings upward by vertical height $h = 0.20\text{ m}$. Find the bullet's initial speed $v_0$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        <em>Stage 1 (Collision — Momentum conserved, KE not conserved):</em> $m v_0 = (m + M)V \implies V = \frac{0.020}{2.00}v_0 = 0.010 v_0$.<br>
        <em>Stage 2 (Swing — Mechanical energy conserved):</em> $\frac{1}{2}(m+M)V^2 = (m+M)gh \implies V = \sqrt{2gh} = \sqrt{2(9.81)(0.20)} = 1.98\text{ m s}^{-1}$.<br>
        Combining: $v_0 = 100 V = 198\text{ m s}^{-1}$.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 1.8 — Potential Energy Equilibrium &amp; Stability</div>
      <p><span class="example-step-label">Problem:</span> A particle moves in 1D under potential energy $U(x) = \frac{a}{x^2} - \frac{b}{x}$ ($a, b > 0$). Find the equilibrium position $x_0$ and prove it is stable.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Force: $F(x) = -\frac{dU}{dx} = \frac{2a}{x^3} - \frac{b}{x^2}$. Setting $F(x_0) = 0 \implies \frac{2a}{x_0^3} = \frac{b}{x_0^2} \implies x_0 = \frac{2a}{b}$.<br>
        Second derivative: $\frac{d^2 U}{dx^2} = \frac{6a}{x^4} - \frac{2b}{x^3}$. At $x_0 = \frac{2a}{b}$, $\left.\frac{d^2 U}{dx^2}\right|_{x_0} = \frac{6a}{(2a/b)^4} - \frac{2b}{(2a/b)^3} = \frac{b^4}{8a^3} > 0$, confirming a local minimum (stable equilibrium).</p>
    </div>
  </section>

  <!-- 1.5 CENTRAL FORCES & GRAVITATION -->
  <section class="section-block" id="s1-5">
    <div class="section-head-row">
      <h3 class="section-title">1.5 Central Forces &amp; Universal Gravitation</h3>
    </div>
    <p class="bridge">
      A central force always points along the radial line to a fixed center and depends solely on distance $r$. This geometric symmetry guarantees angular momentum conservation and confines every orbit to a flat 2D plane.
    </p>

    <div class="env-definition">
      <div class="env-header"><span>Definition 1.1 — Central Force</span></div>
      <div class="env-body">
        A force $\vec{F}(\vec{r})$ is a <strong>central force</strong> if and only if $\vec{F}(\vec{r}) = f(r)\hat{r}$, where $\hat{r} = \vec{r}/r$ is the radial unit vector from a fixed origin $O$ and $f(r)$ depends only on $r = |\vec{r}|$.
      </div>
    </div>

    <div class="env-proof">
      <span class="proof-title">Theorem 1.2 &amp; Proof — Angular Momentum Conservation &amp; Planar Orbit:</span>
      The torque about the force center $O$ is $\vec{\tau} = \vec{r} \times \vec{F} = f(r)(\vec{r} \times \hat{r}) = \vec{0}$. Since $\vec{\tau} = \frac{d\vec{L}}{dt}$, angular momentum $\vec{L} = \vec{r} \times \vec{p}$ is a constant vector in both magnitude and direction. Taking the dot product with $\vec{r}$ gives $\vec{r}\cdot\vec{L} = \vec{r}\cdot(\vec{r}\times\vec{p}) = 0$, proving that $\vec{r}(t)$ stays permanently orthogonal to the fixed vector $\vec{L}$—hence the trajectory is strictly planar. Moreover, $\nabla\times\vec{F} = \vec{0}$, so $U(r) = -\int_\infty^r f(r')\,dr'$ exists and $E = K + U(r)$ is conserved. <span class="qed">$\blacksquare$</span>
    </div>

    <h3>Newton's Law of Gravitation, Potential &amp; Shell Theorem</h3>
    <p>
      For two point masses $M$ and $m$ separated by $r$, $\vec{F}_g = -\frac{GMm}{r^2}\hat{r}$ ($G = 6.674 \times 10^{-11}\text{ N m}^2\text{ kg}^{-2}$). Gravitational field is $\vec{g} = -\frac{GM}{r^2}\hat{r}$ and gravitational potential is $V(r) = \frac{U(r)}{m} = -\frac{GM}{r}$ (with $V(\infty) = 0$).
    </p>

    <div class="env-derivation">
      <span class="proof-title">Derivation 1.3 — Newton's Spherical Shell Theorem:</span>
      Consider a uniform thin spherical shell of radius $R$, total mass $M$, and surface mass density $\sigma = \frac{M}{4\pi R^2}$. Slice the shell into narrow rings of polar angle $\theta$ and width $d\theta$; each ring has mass $dm = \sigma(2\pi R\sin\theta)(R\,d\theta) = \frac{M}{2}\sin\theta\,d\theta$ and every point on it is equidistant $s$ from a test mass $m$ at distance $r$ from the center. By the law of cosines, $s^2 = R^2 + r^2 - 2Rr\cos\theta \implies 2s\,ds = 2Rr\sin\theta\,d\theta \implies \sin\theta\,d\theta = \frac{s\,ds}{Rr}$.<br>
      Integrating potential $dV = -\frac{G\,dm}{s} = -\frac{GM}{2Rr}\,ds$:
      <ul>
        <li><strong>Outside the shell ($r > R$):</strong> $s$ runs from $r - R$ to $r + R \implies V(r) = -\frac{GM}{2Rr}\int_{r-R}^{r+R} ds = -\frac{GM}{r}$, so $g(r) = -\frac{dV}{dr} = -\frac{GM}{r^2}$ (identical to a point mass at the center).</li>
        <li><strong>Inside the shell ($r < R$):</strong> $s$ runs from $R - r$ to $R + r \implies V(r) = -\frac{GM}{2Rr}\int_{R-r}^{R+r} ds = -\frac{GM}{R} = \text{const}$, so $g(r) = -\frac{dV}{dr} = 0$ everywhere inside. (For a uniform solid sphere of radius $R$, enclosing mass $M_{\text{enc}} = M(r/R)^3$ gives $g(r) = \frac{GMr}{R^3}$ for $r < R$). <span class="qed">$\blacksquare$</span></li>
      </ul>
    </div>

    <ul>
      <li><strong>Circular Orbital Speed:</strong> $\frac{mv_o^2}{r} = \frac{GMm}{r^2} \implies v_o = \sqrt{\frac{GM}{r}}$.</li>
      <li><strong>Escape Speed:</strong> Setting total energy $E = \frac{1}{2}mv_e^2 - \frac{GMm}{R} = 0 \implies v_e = \sqrt{\frac{2GM}{R}} = \sqrt{2}\,v_o$ ($\approx 11.2\text{ km s}^{-1}$ at Earth's surface).</li>
    </ul>

    <div class="example-box">
      <div class="example-head">Example 1.9 — Gravitational Field Inside Earth &amp; Escape Speed</div>
      <p><span class="example-step-label">Problem:</span> Taking Earth as a uniform sphere of radius $R_E = 6.37 \times 10^6\text{ m}$ and surface gravity $g_0 = 9.81\text{ m s}^{-2}$, find (a) $g$ at depth $d = \frac{1}{4}R_E$ below the surface, and (b) escape speed from the surface.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        (a) Inside a uniform sphere, $g(r) = g_0\left(\frac{r}{R_E}\right)$. At $r = R_E - \frac{1}{4}R_E = \frac{3}{4}R_E$, $g = \frac{3}{4}(9.81) = 7.36\text{ m s}^{-2}$.<br>
        (b) Using $GM = g_0 R_E^2$: $v_e = \sqrt{\frac{2GM}{R_E}} = \sqrt{2g_0 R_E} = \sqrt{2(9.81)(6.37 \times 10^6)} = 1.12 \times 10^4\text{ m s}^{-1} = 11.2\text{ km s}^{-1}$.</p>
    </div>
  </section>

  <!-- 1.6 KEPLER'S LAWS OF PLANETARY MOTION -->
  <section class="section-block" id="s1-6">
    <div class="section-head-row">
      <h3 class="section-title">1.6 Kepler's Laws of Planetary Motion</h3>
    </div>
    <p class="bridge">
      Kepler's three empirical laws of planetary motion follow directly from Newton's inverse-square law of gravitation and angular momentum conservation.
    </p>

    <figure class="fig">
      <svg viewBox="0 0 480 165" role="img" aria-label="Elliptical planetary orbit showing Sun at focus, perihelion, aphelion, and equal swept areas">
        <ellipse cx="240" cy="82" rx="175" ry="60" class="o"/>
        <line x1="65" y1="82" x2="415" y2="82" class="d"/>
        <circle cx="345" cy="82" r="8" class="p2"/>
        <text x="322" y="106" class="t">Sun (Focus)</text>
        <polygon points="345,82 415,82 396,53" fill="rgba(22,78,99,0.22)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="418" y="68" class="tm">Perihelion (v_max)</text>
        <polygon points="345,82 72,64 66,90" fill="rgba(22,78,99,0.22)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="12" y="56" class="tm">Aphelion (v_min)</text>
        <text x="155" y="156" class="tm">Equal Areas Swept in Equal Times (dA/dt = L / 2m)</text>
      </svg>
      <figcaption>Fig. 1.2 — Kepler's First &amp; Second Laws: Planets travel along ellipses with the Sun at one focus, sweeping equal shaded areas in equal time intervals $\Delta t$.</figcaption>
    </figure>

    <div class="env-derivation">
      <span class="proof-title">Derivation 1.4 — Proofs of Kepler's Three Laws from Inverse-Square Gravity:</span>
      <ol>
        <li><strong>First Law (Law of Orbits):</strong> In polar coordinates $(r, \theta)$ in the orbital plane, radial acceleration is $a_r = \ddot{r} - r\dot{\theta}^2$ and angular momentum is $L = mr^2\dot{\theta}$. Substituting $u(\theta) = \frac{1}{r(\theta)}$ into $m(\ddot{r} - r\dot{\theta}^2) = -\frac{GMm}{r^2}$ gives the Binet orbit equation:
          $$\frac{d^2 u}{d\theta^2} + u = \frac{GMm^2}{L^2} \implies u(\theta) = \frac{1}{r(\theta)} = \frac{GMm^2}{L^2}(1 + e\cos\theta)$$
          where eccentricity $e = \sqrt{1 + \frac{2EL^2}{G^2 M^2 m^3}}$. For bound orbits ($E < 0$, $0 \le e < 1$), this is the polar equation of an <strong>ellipse</strong> with the Sun at one focus and semi-major axis $a = \frac{L^2}{GMm^2(1 - e^2)}$.</li>
        <li><strong>Second Law (Law of Areas):</strong> In time $dt$, the radius vector sweeps a triangle of area $dA = \frac{1}{2}r(r\,d\theta) = \frac{1}{2}r^2\dot{\theta}\,dt$. Since $L = mr^2\dot{\theta}$ is constant for any central force:
          $$\frac{dA}{dt} = \frac{L}{2m} = \text{constant} \implies r_p v_p = r_a v_a$$</li>
        <li><strong>Third Law (Law of Periods):</strong> Integrating $\frac{dA}{dt} = \frac{L}{2m}$ over one complete period $T$ sweeps the ellipse's area $A_{\text{ellipse}} = \pi ab = \pi a^2\sqrt{1 - e^2} = \frac{LT}{2m}$. Squaring and substituting $L^2 = GMm^2 a(1 - e^2)$:
          $$T^2 = \frac{4\pi^2 a^4 (1 - e^2) m^2}{L^2} = \left(\frac{4\pi^2}{GM}\right)a^3$$
          Furthermore, substituting $L^2$ into the eccentricity formula gives total orbital energy $E = -\frac{GMm}{2a}$. <span class="qed">$\blacksquare$</span></li>
      </ol>
    </div>

    <div class="example-box">
      <div class="example-head">Example 1.10 — Geostationary Satellite Altitude &amp; Orbital Energy</div>
      <p><span class="example-step-label">Problem:</span> A $500\text{ kg}$ communications satellite maintains a circular geostationary orbit ($T = 24.0\text{ h} = 86400\text{ s}$) above Earth ($M_E = 5.97 \times 10^{24}\text{ kg}$, $R_E = 6.37 \times 10^6\text{ m}$). Find its orbital radius $r$, altitude $h$, and total mechanical energy $E$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        By Kepler's Third Law:
        $$r = \left(\frac{GM_E T^2}{4\pi^2}\right)^{1/3} = \left(\frac{(6.674 \times 10^{-11})(5.97 \times 10^{24})(86400)^2}{4\pi^2}\right)^{1/3} = (7.534 \times 10^{22})^{1/3} = 4.22 \times 10^7\text{ m}$$
        Altitude: $h = r - R_E = 4.22 \times 10^7 - 0.637 \times 10^7 = 3.58 \times 10^7\text{ m}$ ($35,800\text{ km}$).<br>
        Total energy: $E = -\frac{GM_E m}{2r} = -\frac{(6.674 \times 10^{-11})(5.97 \times 10^{24})(500)}{2(4.22 \times 10^7)} = -2.36 \times 10^9\text{ J}$.</p>
    </div>

    <div class="quiz-box" data-quiz>
      <div class="quiz-title">Chapter 1 Concept Check</div>
      <div class="quiz-q" data-answer="2" data-explanation="By Kepler's Third Law, T₂/T₁ = (a₂/a₁)^(3/2) = 4^(3/2) = 8.">
        <div class="quiz-q-prompt">1. Satellite B orbits Earth in a circular orbit of radius $4R$, while Satellite A orbits at radius $R$. How does Satellite B's period compare to A's?</div>
        <div class="quiz-options">
          <button type="button" class="quiz-opt">A) $2$ times longer</button>
          <button type="button" class="quiz-opt">B) $4$ times longer</button>
          <button type="button" class="quiz-opt">C) $8$ times longer</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
      <div class="quiz-q" data-answer="0" data-explanation="By Newton's Shell Theorem, the gravitational field everywhere inside a uniform hollow spherical shell is identically zero.">
        <div class="quiz-q-prompt">2. A small test mass is placed off-center inside a uniform hollow spherical shell of mass $M$ and radius $R$. What is the net gravitational force on it?</div>
        <div class="quiz-options">
          <button type="button" class="quiz-opt">A) Zero</button>
          <button type="button" class="quiz-opt">B) Directed toward the center of the shell</button>
          <button type="button" class="quiz-opt">C) Directed toward the nearest wall of the shell</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
    </div>

    <details class="book-details">
      <summary>End-of-Chapter 1 Numerical Practice Problems (Click to view &amp; check solutions)</summary>
      <ol>
        <li><strong>Problem 1.1:</strong> A projectile is fired at $40.0\text{ m s}^{-1}$ at $30.0^\circ$ above horizontal. Find (a) maximum height, (b) total flight time, and (c) speed $1.50\text{ s}$ after launch.<br>
          <em>Solution:</em> (a) $H = \frac{40^2 \sin^2 30^\circ}{2(9.81)} = 20.4\text{ m}$; (b) $T = \frac{2(40)\sin 30^\circ}{9.81} = 4.08\text{ s}$; (c) $v_x = 34.64\text{ m s}^{-1}$, $v_y = 20.0 - 9.81(1.50) = 5.29\text{ m s}^{-1} \implies v = \sqrt{34.64^2 + 5.29^2} = 35.0\text{ m s}^{-1}$.</li>
        <li><strong>Problem 1.2:</strong> A $2.0\text{ kg}$ block moving at $6.0\text{ m s}^{-1}$ collides elastically head-on with a stationary $4.0\text{ kg}$ block. Find their final velocities.<br>
          <em>Solution:</em> $v_{1f} = \frac{2-4}{2+4}(6.0) = -2.0\text{ m s}^{-1}$; $v_{2f} = \frac{2(2)}{2+4}(6.0) = +4.0\text{ m s}^{-1}$.</li>
        <li><strong>Problem 1.3:</strong> A comet orbits the Sun with perihelion distance $r_p = 0.50\text{ AU}$ and aphelion distance $r_a = 3.50\text{ AU}$. Find its orbital period in years and speed ratio $v_p / v_a$.<br>
          <em>Solution:</em> $a = \frac{r_p + r_a}{2} = 2.00\text{ AU} \implies T = a^{3/2} = 2.00^{3/2} = 2.83\text{ yr}$; by angular momentum conservation, $\frac{v_p}{v_a} = \frac{r_a}{r_p} = \frac{3.50}{0.50} = 7.0$.</li>
      </ol>
    </details>
  </section>

  <nav class="chapter-nav" aria-label="Chapter 1 navigation">
    <a href="#ch0">← Prev: Front Matter &amp; Appendices</a>
    <a href="#ch2">Next: Chapter 2 — Waves &amp; Vibrations →</a>
  </nav>
</article>
`;
