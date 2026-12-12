window.BOOK_CHAPTERS.ch0 = String.raw`
<article class="chapter" id="ch0">
  <header class="chapter-header">
    <p class="chapter-unit">Front Matter &amp; Mathematical Appendices</p>
    <h2 class="chapter-title">0. Preface, Course Blueprint &amp; Mathematical Primer</h2>
  </header>

  <p class="chapter-lead">
    <strong>PHY 0533 1203D</strong> is a foundational calculus-based course designed to unify four pillars of classical and early-quantum physics: Newtonian mechanics and orbital gravitation, linear and damped oscillations and waves, kinetic theory and macroscopic thermodynamics, and the quantum origins of thermal radiation. Every derivation in this monograph is written from first principles so that mathematical machinery never obscures physical intuition.
  </p>

  <div class="objectives-box">
    <span class="box-label">Front Matter Learning Objectives</span>
    <ul>
      <li>Map every syllabus unit to standard international university textbooks (<em>Resnick, Halliday &amp; Krane</em>, <em>S. P. Puri</em>, and <em>Saha &amp; Srivastava</em>).</li>
      <li>Verify physical equations using dimensional homogeneity, Buckingham-style scaling, and uncertainty propagation.</li>
      <li>Fluently apply vector dot/cross products, partial derivatives, Taylor expansions, and first/second-order ordinary differential equations used throughout Units I–IV.</li>
    </ul>
  </div>

  <div class="must">
    <h3 class="mh">Front Matter Core Blueprint (Must-Know)</h3>
    <ul>
      <li><strong>Base SI Dimensions:</strong> Length $[L]$, Mass $[M]$, Time $[T]$, Thermodynamic Temperature $[\Theta]$, Electric Current $[I]$, Amount of Substance $[N]$.</li>
      <li><strong>Error Propagation:</strong> If $Z = A^a B^b / C^c$, then fractional uncertainty satisfies $\frac{\Delta Z}{Z} = |a|\frac{\Delta A}{A} + |b|\frac{\Delta B}{B} + |c|\frac{\Delta C}{C}$ (worst-case) or $\sqrt{(a\frac{\Delta A}{A})^2 + (b\frac{\Delta B}{B})^2 + (c\frac{\Delta C}{C})^2}$ (quadrature).</li>
      <li><strong>Vector Products:</strong> $\vec{A}\cdot\vec{B} = A_x B_x + A_y B_y + A_z B_z = AB\cos\theta$; $\vec{A}\times\vec{B} = (A_y B_z - A_z B_y)\hat{i} + (A_z B_x - A_x B_z)\hat{j} + (A_x B_y - A_y B_x)\hat{k}$ with $|\vec{A}\times\vec{B}| = AB\sin\theta$.</li>
      <li><strong>Characteristic ODEs:</strong> $\ddot{x} + \omega_0^2 x = 0 \implies x(t) = A\cos(\omega_0 t + \phi)$; $\frac{dy}{dx} = ky \implies y(x) = y_0 e^{kx}$.</li>
    </ul>
  </div>

  <!-- 0.0 SYLLABUS & TEXTBOOK MATRIX -->
  <section class="section-block" id="s0-0">
    <div class="section-head-row">
      <h3 class="section-title">0.0 Course Syllabus &amp; Textbook Reference Matrix</h3>
    </div>
    <p class="bridge">
      Use the cross-reference table below to pair each section of this digital monograph with the corresponding chapters in your recommended library textbooks.
    </p>

    <div class="tw">
      <table>
        <thead>
          <tr>
            <th>Unit &amp; Chapter</th>
            <th>Core Syllabus Topics</th>
            <th>Primary Textbook Mapping</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Unit I · Ch 1</strong><br>Mechanics</td>
            <td>1D/2D kinematics, circular acceleration, projectile motion, Newton's laws, friction, variable mass, work-energy, collisions, central forces, Shell theorem, Kepler's laws.</td>
            <td><em>Resnick, Halliday &amp; Krane</em> (5th Ed., Vol. 1), Ch. 2–9 &amp; Ch. 14.</td>
          </tr>
          <tr>
            <td><strong>Unit II · Ch 2</strong><br>Waves &amp; Vibrations</td>
            <td>SHM, pendulums, damped vibrations ($Q$, $\Lambda$, $\tau$), forced vibrations &amp; resonance, 1D elastic wave equation, strings/rods/fluids, superposition, standing waves, beats, Doppler effect, Fourier theorem &amp; plucked strings.</td>
            <td><em>S. P. Puri</em>, <em>Text Book of Vibrations and Waves</em>, Ch. 1–6; <em>Resnick, Halliday &amp; Krane</em>, Ch. 15, 18–19.</td>
          </tr>
          <tr>
            <td><strong>Unit III · Ch 3</strong><br>Heat &amp; Thermodynamics</td>
            <td>Thermometry, triple point, gas/PRT/thermocouple/pyrometer, thermal expansion, calorimetry, conduction/convection, kinetic theory, Maxwell-Boltzmann speeds, equipartition, mean free path, Zeroth/First/Second laws, Carnot cycle, entropy &amp; $T$–$S$ diagrams.</td>
            <td><em>M. N. Saha &amp; B. N. Srivastava</em>, <em>A Treatise on Heat</em>, Ch. 1–4, 8–10; <em>Resnick, Halliday &amp; Krane</em>, Ch. 21–24.</td>
          </tr>
          <tr>
            <td><strong>Unit IV · Ch 4</strong><br>Thermal Radiation</td>
            <td>Blackbody cavity, Kirchhoff's law, Fraunhofer lines, Stefan-Boltzmann law, Prevost exchange, Wien's displacement &amp; distribution laws, Rayleigh-Jeans ultraviolet catastrophe, Planck's quantum radiation law &amp; classical limits.</td>
            <td><em>Saha &amp; Srivastava</em>, <em>A Treatise on Heat</em>, Ch. 15; <em>Resnick, Halliday &amp; Krane</em> (Vol. 2), Ch. 49.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- 0.1 UNITS, DIMENSIONS & SIGNIFICANT FIGURES -->
  <section class="section-block" id="s0-1">
    <div class="section-head-row">
      <h3 class="section-title">0.1 Appendix A: Units, Dimensions &amp; Significant Figures</h3>
    </div>
    <p class="bridge">
      Every physical equation is a statement about measurable quantities, not pure numbers. Dimensional analysis acts as an automatic algebraic filter that catches missing constants, inverted ratios, and unit mismatches before you plug in a single digit.
    </p>

    <div class="env-law">
      <div class="env-header"><span>Principle 0.1 — Dimensional Homogeneity</span></div>
      <div class="env-body">
        In any physically valid equation, every additive term on both sides must possess the exact same dimensional formula $[M^a L^b T^c \Theta^d]$, and the arguments of all transcendental functions ($\sin x$, $\cos x$, $e^x$, $\ln x$) must be strictly dimensionless ($[M^0 L^0 T^0]$).
      </div>
    </div>

    <div class="tw">
      <table>
        <thead>
          <tr>
            <th>Physical Quantity</th>
            <th>SI Unit</th>
            <th>Dimensional Formula</th>
            <th>Physical Quantity</th>
            <th>SI Unit</th>
            <th>Dimensional Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Force ($F$)</td>
            <td>$\text{N} = \text{kg m s}^{-2}$</td>
            <td>$[M L T^{-2}]$</td>
            <td>Pressure / Stress ($P$)</td>
            <td>$\text{Pa} = \text{N m}^{-2}$</td>
            <td>$[M L^{-1} T^{-2}]$</td>
          </tr>
          <tr>
            <td>Energy / Work / Heat</td>
            <td>$\text{J} = \text{N m}$</td>
            <td>$[M L^2 T^{-2}]$</td>
            <td>Power ($P$)</td>
            <td>$\text{W} = \text{J s}^{-1}$</td>
            <td>$[M L^2 T^{-3}]$</td>
          </tr>
          <tr>
            <td>Angular Momentum ($L$)</td>
            <td>$\text{kg m}^2\text{ s}^{-1}$</td>
            <td>$[M L^2 T^{-1}]$</td>
            <td>Gravitational Constant ($G$)</td>
            <td>$\text{N m}^2\text{ kg}^{-2}$</td>
            <td>$[M^{-1} L^3 T^{-2}]$</td>
          </tr>
          <tr>
            <td>Dynamic Viscosity ($\eta$)</td>
            <td>$\text{Pa s}$</td>
            <td>$[M L^{-1} T^{-1}]$</td>
            <td>Specific Heat ($c$)</td>
            <td>$\text{J kg}^{-1}\text{ K}^{-1}$</td>
            <td>$[L^2 T^{-2} \Theta^{-1}]$</td>
          </tr>
          <tr>
            <td>Entropy ($S$) / $k_B$</td>
            <td>$\text{J K}^{-1}$</td>
            <td>$[M L^2 T^{-2} \Theta^{-1}]$</td>
            <td>Stefan Constant ($\sigma$)</td>
            <td>$\text{W m}^{-2}\text{ K}^{-4}$</td>
            <td>$[M T^{-3} \Theta^{-4}]$</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="example-box">
      <div class="example-head">Example 0.1 — Dimensional Derivation of Wave Speed on a Stretched String</div>
      <p><span class="example-step-label">Problem:</span> Suppose the speed $v$ of a transverse wave on a taut string depends on tension $T$ and linear mass density $\mu$ (mass per unit length). Use dimensional analysis to find $v$ up to a dimensionless constant $C$.</p>
      <p><span class="example-step-label">Strategy:</span> Write $v = C\, T^a \mu^b$ and equate exponents of $[M]$, $[L]$, and $[T]$ on both sides.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Dimensions are $[v] = [L T^{-1}]$, $[T] = [M L T^{-2}]$, and $[\mu] = [M L^{-1}]$. Substituting:
        $$[L^1 T^{-1}] = [M L T^{-2}]^a [M L^{-1}]^b = [M^{a+b} L^{a-b} T^{-2a}]$$
        Matching exponents: $-2a = -1 \implies a = \frac{1}{2}$; $a + b = 0 \implies b = -\frac{1}{2}$; check $a - b = \frac{1}{2} - (-\frac{1}{2}) = 1$ (consistent). Thus $v = C\sqrt{T/\mu}$ (exact wave mechanics fixes $C = 1$).</p>
      <p><span class="example-step-label">Sanity Check:</span> Increasing tension $T$ stiffens the string and raises wave speed; making the string heavier ($\mu$ larger) increases inertia and slows the wave.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 0.2 — Significant Figures &amp; Error Propagation in Measuring $g$</div>
      <p><span class="example-step-label">Problem:</span> A student measures a simple pendulum's length $L = (1.000 \pm 0.002)\text{ m}$ and period $T = (2.006 \pm 0.004)\text{ s}$. Calculate $g = \frac{4\pi^2 L}{T^2}$ and its maximum percentage uncertainty.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Central value: $g = \frac{4\pi^2 (1.000)}{(2.006)^2} = \frac{39.4784}{4.0240} = 9.811\text{ m s}^{-2}$.<br>
        Fractional uncertainties: $\frac{\Delta L}{L} = \frac{0.002}{1.000} = 0.20\%$ and $\frac{\Delta T}{T} = \frac{0.004}{2.006} = 0.20\%$.<br>
        Since $g \propto L^1 T^{-2}$, worst-case percentage error is:
        $$\frac{\Delta g}{g} = \frac{\Delta L}{L} + 2\frac{\Delta T}{T} = 0.20\% + 2(0.20\%) = 0.60\% \implies \Delta g = 0.0060 \times 9.811 \approx 0.06\text{ m s}^{-2}$$
        Report result rounded to the uncertainty's decimal place: $g = (9.81 \pm 0.06)\text{ m s}^{-2}$.</p>
    </div>
  </section>

  <!-- 0.2 VECTOR ALGEBRA & CALCULUS PRIMER -->
  <section class="section-block" id="s0-2">
    <div class="section-head-row">
      <h3 class="section-title">0.2 Appendix B: Vector Algebra &amp; Calculus Math Primer</h3>
    </div>
    <p class="bridge">
      Physics speaks the language of vectors and differential equations. Keep these compact identities handy as your mathematical toolkit for the entire semester.
    </p>

    <h3>Vector Operations in 3D Cartesian Coordinates</h3>
    <p>
      Let $\vec{A} = A_x\hat{i} + A_y\hat{j} + A_z\hat{k}$ and $\vec{B} = B_x\hat{i} + B_y\hat{j} + B_z\hat{k}$ with angle $\theta$ between them:
    </p>
    <ul>
      <li><strong>Scalar (Dot) Product:</strong> $\vec{A}\cdot\vec{B} = AB\cos\theta = A_x B_x + A_y B_y + A_z B_z$ (commutative; used for work $W = \int \vec{F}\cdot d\vec{r}$ and projections).</li>
      <li><strong>Vector (Cross) Product:</strong> $\vec{A}\times\vec{B} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ A_x & A_y & A_z \\ B_x & B_y & B_z \end{vmatrix}$, magnitude $|\vec{A}\times\vec{B}| = AB\sin\theta$, direction by right-hand rule (anti-commutative: $\vec{B}\times\vec{A} = -\vec{A}\times\vec{B}$; used for torque $\vec{\tau} = \vec{r}\times\vec{F}$ and angular momentum $\vec{L} = \vec{r}\times\vec{p}$).</li>
      <li><strong>Time Derivative of a Rotating Unit Vector:</strong> In polar coordinates $(r, \theta)$, $\hat{r} = \cos\theta\,\hat{i} + \sin\theta\,\hat{j}$ and $\hat{\theta} = -\sin\theta\,\hat{i} + \cos\theta\,\hat{j}$, giving $\frac{d\hat{r}}{dt} = \dot{\theta}\hat{\theta}$ and $\frac{d\hat{\theta}}{dt} = -\dot{\theta}\hat{r}$.</li>
    </ul>

    <h3>Essential Taylor Series &amp; Calculus Identities</h3>
    <div class="tw">
      <table>
        <thead>
          <tr>
            <th>Approximation / Operation</th>
            <th>Formula (Valid for $|x| \ll 1$)</th>
            <th>Where Used in This Course</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Binomial Expansion</strong></td>
            <td>$(1 + x)^n \approx 1 + nx + \frac{n(n-1)}{2}x^2$</td>
            <td>Gravity variation with altitude, relativistic/relativistic-free limits.</td>
          </tr>
          <tr>
            <td><strong>Small-Angle Trig</strong></td>
            <td>$\sin\theta \approx \theta - \frac{\theta^3}{6}$, $\;\cos\theta \approx 1 - \frac{\theta^2}{2}$ ($\theta$ in rad)</td>
            <td>Simple pendulum SHM, projectile approximations.</td>
          </tr>
          <tr>
            <td><strong>Exponential &amp; Log</strong></td>
            <td>$e^x \approx 1 + x + \frac{x^2}{2}$, $\;\ln(1 + x) \approx x - \frac{x^2}{2}$</td>
            <td>Planck $\to$ Rayleigh-Jeans limit, Newton's law of cooling.</td>
          </tr>
          <tr>
            <td><strong>Gaussian Integrals</strong></td>
            <td>$\int_0^\infty e^{-\alpha v^2}\,dv = \frac{1}{2}\sqrt{\frac{\pi}{\alpha}}$, $\;\int_0^\infty v^2 e^{-\alpha v^2}\,dv = \frac{1}{4}\sqrt{\frac{\pi}{\alpha^3}}$</td>
            <td>Maxwell–Boltzmann molecular speed averages ($v_p, \bar{v}, v_{\text{rms}}$).</td>
          </tr>
          <tr>
            <td><strong>2nd-Order Linear ODE</strong></td>
            <td>$\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0 \implies x(t) = C_1 e^{r_1 t} + C_2 e^{r_2 t}$</td>
            <td>SHM ($\gamma=0$), damped and forced oscillators ($\gamma > 0$).</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="example-box">
      <div class="example-head">Example 0.3 — Vector Cross Product &amp; Torque Calculation</div>
      <p><span class="example-step-label">Problem:</span> A particle at position $\vec{r} = (2.0\hat{i} - 3.0\hat{j})\text{ m}$ experiences a force $\vec{F} = (4.0\hat{i} + 5.0\hat{j})\text{ N}$. Find the torque $\vec{\tau} = \vec{r}\times\vec{F}$ about the origin and the angle between $\vec{r}$ and $\vec{F}$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        $$\vec{\tau} = (2.0\hat{i} - 3.0\hat{j}) \times (4.0\hat{i} + 5.0\hat{j}) = [2.0(5.0) - (-3.0)(4.0)]\hat{k} = +22.0\hat{k}\text{ N m}$$
        Magnitudes: $r = \sqrt{2^2 + (-3)^2} = \sqrt{13}\text{ m}$, $F = \sqrt{4^2 + 5^2} = \sqrt{41}\text{ N}$.<br>
        Using $\vec{r}\cdot\vec{F} = 2(4) + (-3)(5) = -7\text{ J}$, $\cos\theta = \frac{-7}{\sqrt{13\times 41}} = \frac{-7}{\sqrt{533}} \approx -0.3032 \implies \theta = 107.6^\circ$.</p>
    </div>

    <div class="quiz-box" data-quiz>
      <div class="quiz-title">Quick Check — Front Matter &amp; Math Primer</div>
      <div class="quiz-q" data-answer="1" data-explanation="Inside exp(−E / k_B T), the exponent must be dimensionless, so [E] = [k_B T] = M L² T⁻².">
        <div class="quiz-q-prompt">1. In the Boltzmann factor $e^{-E/(k_B T)}$, what must be the dimensions of the product $k_B T$?</div>
        <div class="quiz-options">
          <button type="button" class="quiz-opt">A) $[M L T^{-2}]$ (Force)</button>
          <button type="button" class="quiz-opt">B) $[M L^2 T^{-2}]$ (Energy)</button>
          <button type="button" class="quiz-opt">C) $[M^0 L^0 T^0]$ (Dimensionless)</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
      <div class="quiz-q" data-answer="2" data-explanation="For a cross product, A × B = 0 whenever A and B are parallel or anti-parallel (sin θ = 0).">
        <div class="quiz-q-prompt">2. If $\vec{A} \neq \vec{0}$ and $\vec{B} \neq \vec{0}$, when does $\vec{A} \times \vec{B} = \vec{0}$?</div>
        <div class="quiz-options">
          <button type="button" class="quiz-opt">A) When $\vec{A}$ and $\vec{B}$ are perpendicular ($\theta = 90^\circ$)</button>
          <button type="button" class="quiz-opt">B) When $|\vec{A}| = |\vec{B}|$</button>
          <button type="button" class="quiz-opt">C) When $\vec{A}$ and $\vec{B}$ are parallel or anti-parallel ($\theta = 0^\circ$ or $180^\circ$)</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
    </div>
  </section>

  <nav class="chapter-nav" aria-label="Chapter 0 navigation">
    <span>Front Matter</span>
    <a href="#ch1">Next: Chapter 1 — Mechanics &amp; Gravitation →</a>
  </nav>
</article>
`;
