window.BOOK_CHAPTERS.ch2 = String.raw`
<article class="chapter" id="ch2">
  <header class="chapter-header">
    <p class="chapter-unit">Unit II · S. P. Puri &amp; Resnick, Halliday &amp; Krane</p>
    <h2 class="chapter-title">2. Waves &amp; Vibrations</h2>
  </header>

  <p class="chapter-lead">
    Every oscillatory system in nature balances three physical tendencies: <em>inertia</em> (mass), a <em>restoring force</em> (elastic stiffness), and <em>energy dissipation</em> (damping). Mastering how these three interact explains simple harmonic oscillators, resonance catastrophes, mechanical wave propagation in strings and fluids, standing waves, the Doppler shift, and Fourier harmonic synthesis.
  </p>

  <div class="objectives-box">
    <span class="box-label">Chapter 2 Learning Objectives</span>
    <ul>
      <li>Solve the SHM differential equation, analyze kinetic/potential energy exchange, and derive periods of spring combinations and simple, compound, and torsional pendulums.</li>
      <li>Solve the damped oscillator ODE across underdamped, critically damped, and overdamped regimes, and compute $\tau$, $\Lambda$, and $Q$.</li>
      <li>Derive steady-state driven amplitude $A(\omega)$ and phase lag $\delta(\omega)$, distinguishing displacement resonance from velocity/power resonance.</li>
      <li>Derive the 1D wave equation and wave speeds in stretched strings, solid rods, and fluids (including Laplace's adiabatic correction).</li>
      <li>Analyze wave superposition, standing wave modes on strings and pipes, beats, Doppler shifts, and Euler–Fourier series expansions.</li>
    </ul>
  </div>

  <div class="must">
    <h3 class="mh">Chapter 2 Core Blueprint (Must-Know)</h3>
    <ul>
      <li><strong>SHM:</strong> $\ddot{x} + \omega_0^2 x = 0 \implies x(t) = A\cos(\omega_0 t + \phi)$ with $\omega_0 = \sqrt{k/m}$, $E = \frac{1}{2}kA^2$.</li>
      <li><strong>Damped Vibrations:</strong> $\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0$ ($\gamma = \frac{b}{2m}$). Underdamped ($\gamma < \omega_0$): $\omega_d = \sqrt{\omega_0^2 - \gamma^2}$, $\tau = \frac{1}{2\gamma}$, $\Lambda = \gamma T_d$, $Q = \frac{\omega_0}{2\gamma} = \frac{\pi}{\Lambda}$.</li>
      <li><strong>Forced Vibrations &amp; Resonance:</strong> $A(\omega) = \frac{F_0/m}{\sqrt{(\omega_0^2 - \omega^2)^2 + 4\gamma^2\omega^2}}$, $\tan\delta = \frac{2\gamma\omega}{\omega_0^2 - \omega^2}$; amplitude peak at $\omega_r = \sqrt{\omega_0^2 - 2\gamma^2}$; power peak at $\omega = \omega_0$.</li>
      <li><strong>Elastic Waves &amp; Acoustics:</strong> $\frac{\partial^2 y}{\partial t^2} = v^2\frac{\partial^2 y}{\partial x^2}$; $v_{\text{string}} = \sqrt{T/\mu}$; $v_{\text{rod}} = \sqrt{Y/\rho}$; $v_{\text{gas}} = \sqrt{\gamma P/\rho}$; $f_{\text{beat}} = |f_1 - f_2|$; Doppler $f' = f\left(\frac{v \pm v_o}{v \mp v_s}\right)$.</li>
      <li><strong>Fourier Series:</strong> $f(t) = \frac{a_0}{2} + \sum_{n=1}^{\infty}(a_n\cos n\omega t + b_n\sin n\omega t)$ on period $T = 2\pi/\omega$.</li>
    </ul>
  </div>

  <!-- 2.1 SIMPLE HARMONIC MOTION -->
  <section class="section-block" id="s2-1">
    <div class="section-head-row">
      <h3 class="section-title">2.1 Simple Harmonic Motion (SHM)</h3>
    </div>
    <p class="bridge">
      Expanding any smooth potential energy well $U(x)$ around a stable minimum $x_0$ gives $U(x) \approx U(x_0) + \frac{1}{2}U''(x_0)(x - x_0)^2$, making linear restoring forces and SHM ubiquitous across physics.
    </p>

    <div class="env-derivation">
      <span class="proof-title">Derivation 2.1 — SHM Equation of Motion, Phase Space &amp; Energy Partition:</span>
      Hooke's restoring law $F = -kx$ combined with $m\ddot{x} = F$ yields $\frac{d^2x}{dt^2} + \omega_0^2 x = 0$ where $\omega_0 = \sqrt{k/m}$. Multiplying by $\dot{x}$ and integrating gives the phase-space ellipse:
      $$\dot{x}\ddot{x} + \omega_0^2 x\dot{x} = 0 \implies \frac{1}{2}v^2 + \frac{1}{2}\omega_0^2 x^2 = \frac{1}{2}\omega_0^2 A^2 \implies v(x) = \pm\omega_0\sqrt{A^2 - x^2}$$
      Integrating $\frac{dx}{\sqrt{A^2 - x^2}} = \pm\omega_0\,dt$ yields $x(t) = A\cos(\omega_0 t + \phi)$ and $v(t) = -\omega_0 A\sin(\omega_0 t + \phi)$. Kinetic and potential energies are:
      $$K(t) = \frac{1}{2}kA^2\sin^2(\omega_0 t + \phi), \qquad U(t) = \frac{1}{2}kA^2\cos^2(\omega_0 t + \phi), \qquad E = K + U = \frac{1}{2}kA^2 = \text{const}$$
      Over one full period $T_0 = 2\pi/\omega_0$, $\langle K \rangle = \langle U \rangle = \frac{1}{4}kA^2 = \frac{1}{2}E$. <span class="qed">$\blacksquare$</span>
    </div>

    <div class="tw">
      <table>
        <thead>
          <tr>
            <th>Oscillator Type</th>
            <th>Restoring Torque / Force</th>
            <th>Natural Period $T_0$</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Springs in Series / Parallel</strong></td>
            <td>Series: $k_{\text{eq}}^{-1} = k_1^{-1} + k_2^{-1}$; Parallel: $k_{\text{eq}} = k_1 + k_2$</td>
            <td>$T_0 = 2\pi\sqrt{m/k_{\text{eq}}}$</td>
          </tr>
          <tr>
            <td><strong>Simple Pendulum</strong></td>
            <td>$\tau = -mgL\sin\theta \approx -mgL\theta$ ($\theta \ll 1\text{ rad}$)</td>
            <td>$T_0 = 2\pi\sqrt{L/g}$</td>
          </tr>
          <tr>
            <td><strong>Compound Pendulum</strong></td>
            <td>$I\ddot{\theta} = -mgd\theta$ ($d =$ pivot-to-CM distance)</td>
            <td>$T_0 = 2\pi\sqrt{\frac{I}{mgd}} = 2\pi\sqrt{\frac{k_g^2 + d^2}{gd}}$</td>
          </tr>
          <tr>
            <td><strong>Torsional Pendulum</strong></td>
            <td>$I\ddot{\theta} = -\kappa\theta$ ($\kappa =$ torsional rigidity)</td>
            <td>$T_0 = 2\pi\sqrt{I/\kappa}$</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p>
      <strong>Lissajous Figures <span class="badge-extension">Extension · Beyond Core Syllabus</span>:</strong> Superposing perpendicular SHMs $x = A\cos(\omega_0 t)$ and $y = B\cos(\omega_0 t + \delta)$ traces $\frac{x^2}{A^2} + \frac{y^2}{B^2} - \frac{2xy}{AB}\cos\delta = \sin^2\delta$—collapsing to diagonal lines at $\delta = 0, \pi$ and a principal ellipse (or circle if $A=B$) at $\delta = \pi/2$.
    </p>

    <div class="example-box">
      <div class="example-head">Example 2.1 — Compound Pendulum Minimum Period</div>
      <p><span class="example-step-label">Problem:</span> A uniform thin rod of length $L = 1.20\text{ m}$ swings as a compound pendulum about a horizontal pivot at distance $d$ from its center of mass. Find (a) the period when pivoted at one end ($d = L/2$) and (b) the minimum possible period.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        For a uniform rod, $I_{\text{cm}} = \frac{1}{12}mL^2 \implies k_g^2 = \frac{L^2}{12}$.<br>
        (a) At $d = \frac{L}{2} = 0.60\text{ m}$: $L_{\text{eq}} = \frac{k_g^2 + d^2}{d} = \frac{L^2/12 + L^2/4}{L/2} = \frac{2}{3}L = 0.80\text{ m} \implies T = 2\pi\sqrt{\frac{0.80}{9.81}} = 1.79\text{ s}$.<br>
        (b) Minimizing $L_{\text{eq}}(d) = \frac{k_g^2}{d} + d$ via $\frac{dL_{\text{eq}}}{dd} = 0$ gives $d = k_g = \frac{L}{\sqrt{12}} = 0.346\text{ m}$, yielding $L_{\text{eq,min}} = 2k_g = \frac{L}{\sqrt{3}} = 0.693\text{ m}$ and $T_{\min} = 2\pi\sqrt{\frac{0.693}{9.81}} = 1.67\text{ s}$.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 2.2 — Instantaneous Energy Partition in SHM</div>
      <p><span class="example-step-label">Problem:</span> A $0.50\text{ kg}$ block on a spring ($k = 200\text{ N m}^{-1}$) oscillates with amplitude $A = 0.10\text{ m}$. At displacement $x = 0.060\text{ m}$, calculate $U$, $K$, and speed $v$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Total energy: $E = \frac{1}{2}kA^2 = \frac{1}{2}(200)(0.10)^2 = 1.00\text{ J}$.<br>
        Potential energy at $x = 0.060\text{ m}$: $U = \frac{1}{2}(200)(0.060)^2 = 0.36\text{ J}$.<br>
        Kinetic energy: $K = E - U = 1.00 - 0.36 = 0.64\text{ J} \implies v = \sqrt{\frac{2K}{m}} = \sqrt{\frac{2(0.64)}{0.50}} = 1.60\text{ m s}^{-1}$.</p>
    </div>
  </section>

  <!-- 2.2 DAMPED HARMONIC VIBRATIONS -->
  <section class="section-block" id="s2-2">
    <div class="section-head-row">
      <h3 class="section-title">2.2 Damped Harmonic Vibrations</h3>
    </div>
    <p class="bridge">
      Adding viscous drag $F_d = -b\dot{x}$ drains mechanical energy exponentially and splits oscillatory motion into three distinct damping regimes.
    </p>

    <figure class="fig">
      <svg viewBox="0 0 480 170" role="img" aria-label="Damped harmonic motion curves comparing underdamped, critically damped, and overdamped behavior">
        <line x1="36" y1="88" x2="445" y2="88" class="a"/>
        <line x1="36" y1="14" x2="36" y2="158" class="a"/>
        <text x="434" y="103" class="tm">t</text>
        <text x="20" y="24" class="tm">x(t)</text>
        <path d="M 36 22 Q 165 66, 430 86" class="d"/>
        <path d="M 36 154 Q 165 110, 430 90" class="d"/>
        <path d="M 36 22 C 66 22, 76 136, 106 136 C 136 136, 146 52, 176 52 C 206 52, 216 114, 246 114 C 276 114, 286 71, 316 71 C 346 71, 356 98, 386 98 C 406 98, 416 85, 430 87" class="c"/>
        <path d="M 36 22 C 72 22, 96 88, 178 88 L 430 88" class="c2"/>
        <path d="M 36 22 C 115 26, 225 75, 430 86" class="o"/>
        <text x="268" y="24" class="t" fill="var(--accent)">— Underdamped (γ &lt; ω₀)</text>
        <text x="268" y="40" class="t" fill="var(--warn-border)">— Critically Damped (γ = ω₀)</text>
        <text x="268" y="56" class="t">— Overdamped (γ &gt; ω₀)</text>
      </svg>
      <figcaption>Fig. 2.1 — Three damping regimes of $\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0$.</figcaption>
    </figure>

    <div class="env-derivation">
      <span class="proof-title">Derivation 2.2 — Characteristic Roots &amp; Damping Regimes:</span>
      Substituting $x(t) = e^{rt}$ into $m\ddot{x} + b\dot{x} + kx = 0 \implies \ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0$ ($\gamma = \frac{b}{2m}$) yields $r^2 + 2\gamma r + \omega_0^2 = 0 \implies r = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}$:
      <ol>
        <li><strong>Underdamped ($\gamma < \omega_0$):</strong> Complex roots $r = -\gamma \pm i\omega_d$ with $\omega_d = \sqrt{\omega_0^2 - \gamma^2}$ give $x(t) = A_0 e^{-\gamma t}\cos(\omega_d t + \phi)$.</li>
        <li><strong>Critically Damped ($\gamma = \omega_0$):</strong> Repeated root $r = -\omega_0$ gives $x(t) = (C_1 + C_2 t)e^{-\omega_0 t}$ (fastest non-oscillatory return to equilibrium).</li>
        <li><strong>Overdamped ($\gamma > \omega_0$):</strong> Real negative roots $r_{1,2} = -\gamma \pm \beta$ ($\beta = \sqrt{\gamma^2 - \omega_0^2}$) give $x(t) = C_1 e^{-(\gamma - \beta)t} + C_2 e^{-(\gamma + \beta)t}$. <span class="qed">$\blacksquare$</span></li>
      </ol>
    </div>

    <ul>
      <li><strong>Energy Relaxation Time ($\tau$):</strong> $E(t) \approx E_0 e^{-2\gamma t} = E_0 e^{-t/\tau} \implies \tau = \frac{1}{2\gamma} = \frac{m}{b}$.</li>
      <li><strong>Logarithmic Decrement ($\Lambda$):</strong> $\Lambda = \ln\!\left(\frac{A_n}{A_{n+1}}\right) = \gamma T_d = \frac{2\pi\gamma}{\omega_d}$. Over $N$ cycles, $\Lambda = \frac{1}{N}\ln\!\left(\frac{A_0}{A_N}\right)$.</li>
      <li><strong>Quality Factor ($Q$):</strong> $Q = 2\pi\frac{E}{|\Delta E|_{\text{cycle}}} = \frac{\omega_0}{2\gamma} = \omega_0\tau \approx \frac{\pi}{\Lambda}$ (for $\gamma \ll \omega_0$).</li>
    </ul>

    <div class="example-box">
      <div class="example-head">Example 2.3 — Logarithmic Decrement &amp; Quality Factor</div>
      <p><span class="example-step-label">Problem:</span> A lightly damped oscillator loses $40\%$ of its amplitude after $10$ complete oscillations of period $T_d = 0.50\text{ s}$. Find $\Lambda$, $\gamma$, and $Q$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        After $N = 10$ cycles, $A_{10} = 0.60 A_0 \implies \Lambda = \frac{1}{10}\ln\!\left(\frac{1}{0.60}\right) = \frac{0.5108}{10} = 0.0511$.<br>
        Decay rate: $\gamma = \frac{\Lambda}{T_d} = \frac{0.0511}{0.50} = 0.102\text{ s}^{-1}$.<br>
        Quality factor: $Q \approx \frac{\pi}{\Lambda} = \frac{3.1416}{0.0511} \approx 61.5$.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 2.4 — Designing a Critically Damped Suspension</div>
      <p><span class="example-step-label">Problem:</span> A $250\text{ kg}$ quarter-car suspension has spring constant $k = 1.60 \times 10^4\text{ N m}^{-1}$. Find the damping coefficient $b$ required for critical damping.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Natural frequency: $\omega_0 = \sqrt{\frac{k}{m}} = \sqrt{\frac{16000}{250}} = \sqrt{64} = 8.00\text{ rad s}^{-1}$.<br>
        Critical damping requires $\gamma = \omega_0 \implies \frac{b}{2m} = \omega_0 \implies b = 2m\omega_0 = 2(250)(8.00) = 4.00 \times 10^3\text{ N s m}^{-1}$.</p>
    </div>
  </section>

  <!-- 2.3 FORCED VIBRATIONS & RESONANCE -->
  <section class="section-block" id="s2-3">
    <div class="section-head-row">
      <h3 class="section-title">2.3 Forced Vibrations &amp; Resonance</h3>
    </div>
    <p class="bridge">
      Driving a damped oscillator with $F(t) = F_0\cos\omega t$ produces a decaying transient plus a permanent steady-state oscillation at the driver's frequency $\omega$.
    </p>

    <div class="env-derivation">
      <span class="proof-title">Derivation 2.3 — Steady-State Amplitude, Phase Lag &amp; Resonance Conditions:</span>
      Substitute $x(t) = A\cos(\omega t - \delta)$ into $\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = \frac{F_0}{m}\cos[(\omega t - \delta) + \delta]$. Expanding $\cos[(\omega t - \delta) + \delta]$ and equating coefficients of $\cos(\omega t - \delta)$ and $\sin(\omega t - \delta)$ separately gives:
      $$(\omega_0^2 - \omega^2)A = \frac{F_0}{m}\cos\delta, \qquad 2\gamma\omega A = \frac{F_0}{m}\sin\delta$$
      Squaring and adding yields $A(\omega)$, while dividing yields $\tan\delta$:
      $$A(\omega) = \frac{F_0 / m}{\sqrt{(\omega_0^2 - \omega^2)^2 + 4\gamma^2\omega^2}}, \qquad \tan\delta = \frac{2\gamma\omega}{\omega_0^2 - \omega^2}$$
      <ul>
        <li><strong>Displacement Resonance ($\omega_r$):</strong> Minimizing the denominator $D(\omega) = (\omega_0^2 - \omega^2)^2 + 4\gamma^2\omega^2$ via $\frac{dD}{d\omega} = 0 \implies -4\omega(\omega_0^2 - \omega^2) + 8\gamma^2\omega = 0 \implies \omega_r = \sqrt{\omega_0^2 - 2\gamma^2}$ (for $\omega_0 > \sqrt{2}\gamma$), with $A_{\max} = \frac{F_0}{2m\gamma\sqrt{\omega_0^2 - \gamma^2}} \approx Q\left(\frac{F_0}{k}\right)$.</li>
        <li><strong>Velocity &amp; Power Resonance ($\omega = \omega_0$):</strong> Velocity amplitude $v_0(\omega) = \omega A(\omega) = \frac{F_0/m}{\sqrt{(\frac{\omega_0^2 - \omega^2}{\omega})^2 + 4\gamma^2}}$ peaks <em>exactly</em> at $\omega = \omega_0$ ($v_{\max} = \frac{F_0}{b}$, $\delta = \frac{\pi}{2}$), where average absorbed power $\langle P \rangle = \frac{1}{2}F_0 v_0\sin\delta = \frac{F_0^2}{2b}$ is maximum. Half-power bandwidth is $\Delta\omega = 2\gamma \implies Q = \frac{\omega_0}{\Delta\omega}$. <span class="qed">$\blacksquare$</span></li>
      </ul>
    </div>

    <!-- Interactive Simulation Lab 2.1 -->
    <div class="sim-lab" data-sim="resonance"></div>

    <div class="example-box">
      <div class="example-head">Example 2.5 — Driven Oscillator Amplitude &amp; Phase</div>
      <p><span class="example-step-label">Problem:</span> An oscillator with $m = 2.0\text{ kg}$, $k = 200\text{ N m}^{-1}$, and $b = 4.0\text{ N s m}^{-1}$ is driven by $F(t) = 10\cos(10t)\text{ N}$. Find steady-state amplitude $A$, phase lag $\delta$, and average power absorbed.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        $\omega_0 = \sqrt{200/2.0} = 10.0\text{ rad s}^{-1}$, $\gamma = \frac{4.0}{2(2.0)} = 1.0\text{ s}^{-1}$.<br>
        Since $\omega = \omega_0 = 10.0\text{ rad s}^{-1}$, the system is at velocity/power resonance: $\tan\delta = \infty \implies \delta = \frac{\pi}{2}\text{ rad}$ ($90^\circ$).<br>
        Amplitude: $A = \frac{F_0/m}{2\gamma\omega_0} = \frac{5.0}{2(1.0)(10.0)} = 0.25\text{ m}$.<br>
        Average power: $\langle P \rangle = \frac{F_0^2}{2b} = \frac{100}{8.0} = 12.5\text{ W}$.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 2.6 — Bandwidth &amp; Sharpness of Resonance</div>
      <p><span class="example-step-label">Problem:</span> A mechanical resonator peaks at $f_0 = 400\text{ Hz}$ and drops to half its maximum absorbed power at $396\text{ Hz}$ and $404\text{ Hz}$. Find its Quality Factor $Q$ and relaxation time $\tau$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Bandwidth: $\Delta f = 404 - 396 = 8.0\text{ Hz} \implies Q = \frac{f_0}{\Delta f} = \frac{400}{8.0} = 50$.<br>
        Since $Q = \omega_0\tau = 2\pi f_0 \tau$, $\tau = \frac{Q}{2\pi f_0} = \frac{50}{2\pi(400)} = 0.0199\text{ s}$.</p>
    </div>
  </section>

  <!-- 2.4 WAVES IN ELASTIC MEDIA -->
  <section class="section-block" id="s2-4">
    <div class="section-head-row">
      <h3 class="section-title">2.4 Waves in Elastic Media</h3>
    </div>
    <p class="bridge">
      Coupling neighboring mass elements via elastic tension or bulk stress turns local oscillations into traveling waves governed by the 1D partial differential wave equation.
    </p>

    <div class="env-derivation">
      <span class="proof-title">Derivation 2.4 — 1D Wave Equation &amp; Speeds in Strings, Rods, and Gases:</span>
      <ol>
        <li><strong>Stretched String:</strong> Consider a string segment $[x, x+dx]$ of mass $dm = \mu\,dx$ under tension $T$ making small slopes $\theta \approx \frac{\partial y}{\partial x}$. Net transverse force is $dF_y = T\left[\left(\frac{\partial y}{\partial x}\right)_{x+dx} - \left(\frac{\partial y}{\partial x}\right)_x\right] = T\frac{\partial^2 y}{\partial x^2}\,dx$. Equating to $(\mu\,dx)\frac{\partial^2 y}{\partial t^2}$ yields:
          $$\frac{\partial^2 y}{\partial t^2} = \left(\frac{T}{\mu}\right)\frac{\partial^2 y}{\partial x^2} \implies v_{\text{string}} = \sqrt{\frac{T}{\mu}}$$</li>
        <li><strong>Solid Rod &amp; Fluid (Laplace's Correction):</strong> Replacing tension $T$ by Young's modulus $Y$ (or bulk modulus $B$) and linear density $\mu$ by volume density $\rho$ gives $v_{\text{rod}} = \sqrt{Y/\rho}$ and $v_{\text{fluid}} = \sqrt{B/\rho}$. Newton assumed isothermal compression ($B_T = P \implies v = \sqrt{P/\rho}$, predicting $280\text{ m s}^{-1}$ in air—$16\%$ too low). <strong>Laplace</strong> recognized that rapid sound oscillations are <em>adiabatic</em> ($PV^\gamma = \text{const} \implies B_S = -V\frac{dP}{dV} = \gamma P$), yielding:
          $$v_{\text{sound}} = \sqrt{\frac{\gamma P}{\rho}} = \sqrt{\frac{\gamma R T}{M}} \quad (\approx 343\text{ m s}^{-1}\text{ in air at }20^\circ\text{C})$$</li>
        <li><strong>Power Transmitted on a String:</strong> For $y(x,t) = A\sin(kx - \omega t)$, average power is $\langle P \rangle = \frac{1}{2}\mu v\omega^2 A^2 = 2\pi^2\mu v f^2 A^2$. <span class="qed">$\blacksquare$</span></li>
      </ol>
    </div>

    <p>
      <strong>Acoustic Impedance &amp; Dispersion <span class="badge-extension">Extension · Beyond Core Syllabus</span>:</strong> Characteristic impedance $Z = \rho v$ governs boundary reflection amplitude $r = \frac{Z_1 - Z_2}{Z_1 + Z_2}$. In dispersive media, crests move at <em>phase velocity</em> $v_p = \omega/k$ while wave packets carry energy at <em>group velocity</em> $v_g = \frac{d\omega}{dk}$.
    </p>

    <div class="example-box">
      <div class="example-head">Example 2.7 — Speed of Sound in Air vs. Helium</div>
      <p><span class="example-step-label">Problem:</span> Using Laplace's formula $v = \sqrt{\gamma RT/M}$, compute the speed of sound at $T = 300\text{ K}$ in (a) dry air ($\gamma = 1.40$, $M = 0.0290\text{ kg mol}^{-1}$) and (b) helium ($\gamma = 1.67$, $M = 0.00400\text{ kg mol}^{-1}$).</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        (a) $v_{\text{air}} = \sqrt{\frac{1.40(8.314)(300)}{0.0290}} = \sqrt{1.204 \times 10^5} = 347\text{ m s}^{-1}$.<br>
        (b) $v_{\text{He}} = \sqrt{\frac{1.67(8.314)(300)}{0.00400}} = \sqrt{1.041 \times 10^6} = 1020\text{ m s}^{-1}$ (nearly $3\times$ faster, explaining the high-pitched helium voice shift).</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 2.8 — Wave Power on a Taut Wire</div>
      <p><span class="example-step-label">Problem:</span> A steel wire ($\mu = 0.010\text{ kg m}^{-1}$) under tension $T = 160\text{ N}$ carries a $50\text{ Hz}$ sinusoidal wave of amplitude $A = 2.0\text{ mm}$. Find the wave speed and average power transmitted.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Wave speed: $v = \sqrt{\frac{T}{\mu}} = \sqrt{\frac{160}{0.010}} = 126.5\text{ m s}^{-1}$.<br>
        Average power: $\langle P \rangle = 2\pi^2 \mu v f^2 A^2 = 2\pi^2(0.010)(126.5)(50)^2(0.0020)^2 = 0.250\text{ W}$.</p>
    </div>
  </section>

  <!-- 2.5 SUPERPOSITION, STANDING WAVES, BEATS & DOPPLER EFFECT -->
  <section class="section-block" id="s2-5">
    <div class="section-head-row">
      <h3 class="section-title">2.5 Superposition, Standing Waves, Beats &amp; Doppler Effect</h3>
    </div>
    <p class="bridge">
      Because the classical wave equation is linear, overlapping waves simply add: $y(x,t) = y_1(x,t) + y_2(x,t)$. Depending on direction and frequency offset, superposition produces interference, standing normal modes, or audible beats.
    </p>

    <ul>
      <li><strong>Interference &amp; Phase Difference:</strong> Two coherent waves of equal amplitude $A$ and phase difference $\Delta\phi = \frac{2\pi}{\lambda}\Delta x$ combine to amplitude $A_{\text{res}} = 2A\left|\cos\frac{\Delta\phi}{2}\right|$ and intensity $I = 4I_0\cos^2\!\left(\frac{\Delta\phi}{2}\right)$ (constructive when $\Delta x = m\lambda$; destructive when $\Delta x = (m + \frac{1}{2})\lambda$).</li>
      <li><strong>Standing Waves &amp; Normal Modes:</strong> Counter-propagating waves $A\sin(kx - \omega t) + A\sin(kx + \omega t) = [2A\sin(kx)]\cos(\omega t)$ lock nodes at $\sin(kx) = 0$:
        <ul>
          <li><em>Stretched String (length $L$, both ends fixed) &amp; Open Organ Pipe:</em> $f_n = n\left(\frac{v}{2L}\right)$ for $n = 1, 2, 3, \dots$ (all harmonics present).</li>
          <li><em>Closed Organ Pipe (one end closed, one open):</em> $f_n = n\left(\frac{v}{4L}\right)$ for $n = 1, 3, 5, \dots$ (<strong>only odd harmonics</strong> present).</li>
        </ul>
      </li>
      <li><strong>Beats:</strong> Superposing two close frequencies $f_1, f_2$ yields $y(t) = \left[2A\cos\!\left(2\pi\frac{f_1 - f_2}{2}t\right)\right]\sin\!\left(2\pi\frac{f_1 + f_2}{2}t\right)$, producing intensity pulsations at beat frequency $f_{\text{beat}} = |f_1 - f_2|$.</li>
      <li><strong>Doppler Effect &amp; Sound Intensity:</strong> When observer ($v_o$) and source ($v_s$) move along their joining line in a medium with sound speed $v$:
        $$f' = f\left(\frac{v \pm v_o}{v \mp v_s}\right) \quad (\text{top signs: moving toward each other; bottom: away})$$
        If $v_s > v$, wave crests pile up into a Mach cone of half-angle $\sin\theta_M = \frac{v}{v_s}$ (sonic boom). Sound intensity level in decibels is $\beta = 10\log_{10}(I/I_0)\text{ dB}$ ($I_0 = 10^{-12}\text{ W m}^{-2}$).</li>
    </ul>

    <div class="example-box">
      <div class="example-head">Example 2.9 — Closed vs. Open Organ Pipe Harmonics</div>
      <p><span class="example-step-label">Problem:</span> An open organ pipe of length $L_1 = 0.85\text{ m}$ resonates at its fundamental frequency in air ($v = 340\text{ m s}^{-1}$). What length $L_2$ of a closed pipe has its 3rd harmonic equal to the open pipe's 2nd harmonic?</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Open pipe 2nd harmonic: $f_{2,\text{open}} = 2\left(\frac{v}{2L_1}\right) = \frac{340}{0.85} = 400\text{ Hz}$.<br>
        Closed pipe 3rd harmonic ($n = 3$): $f_{3,\text{closed}} = \frac{3v}{4L_2} = 400\text{ Hz} \implies L_2 = \frac{3(340)}{4(400)} = 0.638\text{ m}$.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 2.10 — Siren Doppler Shift &amp; Beats</div>
      <p><span class="example-step-label">Problem:</span> An ambulance siren emitting $f = 700\text{ Hz}$ approaches a stationary wall at $v_s = 20\text{ m s}^{-1}$ ($v_{\text{sound}} = 340\text{ m s}^{-1}$). Find (a) the frequency received by the wall and (b) the beat frequency heard by the ambulance driver between the direct siren and the wall's echo.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        (a) Wall acts as stationary observer ($v_o = 0$): $f_{\text{wall}} = 700\left(\frac{340}{340 - 20}\right) = 700\left(\frac{340}{320}\right) = 743.75\text{ Hz}$.<br>
        (b) Wall re-emits $743.75\text{ Hz}$ as a stationary source toward the approaching driver ($v_o = 20\text{ m s}^{-1}$):
        $$f_{\text{echo}} = 743.75\left(\frac{340 + 20}{340}\right) = 700\left(\frac{360}{320}\right) = 787.5\text{ Hz}$$
        Driver hears $f_{\text{beat}} = |787.5 - 700| = 87.5\text{ Hz}$.</p>
    </div>
  </section>

  <!-- 2.6 FOURIER'S THEOREM & APPLICATIONS -->
  <section class="section-block" id="s2-6">
    <div class="section-head-row">
      <h3 class="section-title">2.6 Fourier's Theorem &amp; Applications</h3>
    </div>
    <p class="bridge">
      Fourier's theorem proves that any periodic waveform—square, sawtooth, triangular, or plucked string—decomposes uniquely into a sum of harmonic sine and cosine waves.
    </p>

    <div class="env-theorem">
      <div class="env-header"><span>Theorem 2.1 — Fourier's Theorem &amp; Euler–Fourier Coefficients</span></div>
      <div class="env-body">
        Any piecewise-smooth periodic function $f(t)$ of period $T = 2\pi/\omega$ satisfying the Dirichlet conditions (finite discontinuities, finite extrema, absolutely integrable over $T$) expands as:
        $$f(t) = \frac{a_0}{2} + \sum_{n=1}^{\infty}\big(a_n\cos n\omega t + b_n\sin n\omega t\big)$$
        where orthogonality ($\int_0^T \sin n\omega t\cos m\omega t\,dt = 0$, $\int_0^T \cos^2 n\omega t\,dt = \frac{T}{2}$) yields:
        $$a_0 = \frac{2}{T}\int_0^T f(t)\,dt, \qquad a_n = \frac{2}{T}\int_0^T f(t)\cos n\omega t\,dt, \qquad b_n = \frac{2}{T}\int_0^T f(t)\sin n\omega t\,dt$$
      </div>
    </div>

    <div class="env-derivation">
      <span class="proof-title">Derivation 2.5 — Harmonic Expansions of Square, Sawtooth, Triangular Waves &amp; Plucked String:</span>
      <ul>
        <li><strong>Symmetry Rules:</strong> Even functions ($f(-t)=f(t)$) have $b_n = 0$; odd functions ($f(-t)=-f(t)$) have $a_0 = a_n = 0$; half-wave symmetric functions ($f(t+T/2)=-f(t)$) have zero even harmonics ($a_{2k}=b_{2k}=0$).</li>
        <li><strong>Square Wave ($f(t) = +h$ on $(0, T/2)$, $-h$ on $(-T/2, 0)$):</strong> Odd &amp; half-wave symmetric $\implies a_n = 0$ and for odd $n$:
          $$b_n = \frac{4}{T}\int_0^{T/2} h\sin(n\omega t)\,dt = \frac{4h}{n\pi} \implies f(t) = \frac{4h}{\pi}\left(\sin\omega t + \frac{1}{3}\sin 3\omega t + \frac{1}{5}\sin 5\omega t + \dots\right)$$</li>
        <li><strong>Sawtooth Wave ($f(t) = \frac{2h}{T}t$ on $(-T/2, T/2)$):</strong> Odd function; integrating by parts gives $b_n = \frac{2h}{n\pi}(-1)^{n+1}$:
          $$f(t) = \frac{2h}{\pi}\left(\sin\omega t - \frac{1}{2}\sin 2\omega t + \frac{1}{3}\sin 3\omega t - \dots\right)$$</li>
        <li><strong>Triangular Wave (Even, peak $\pm h$):</strong> $f(t) = \frac{8h}{\pi^2}\left(\cos\omega t + \frac{1}{9}\cos 3\omega t + \frac{1}{25}\cos 5\omega t + \dots\right)$.</li>
        <li><strong>Young–Helmholtz Plucked String Law:</strong> Plucking a string of length $L$ by height $h$ at $x = x_0$ gives $y(x,0) = \sum_{n=1}^{\infty} B_n\sin\frac{n\pi x}{L}$ with $B_n = \frac{2h L^2}{\pi^2 x_0(L - x_0)n^2}\sin\!\left(\frac{n\pi x_0}{L}\right)$. Every harmonic having a node at the pluck point ($\sin\frac{n\pi x_0}{L} = 0$) disappears! <span class="qed">$\blacksquare$</span></li>
      </ul>
    </div>

    <!-- Interactive Simulation Lab 2.2 -->
    <div class="sim-lab" data-sim="fourier"></div>

    <div class="example-box">
      <div class="example-head">Example 2.11 — Missing Harmonics on a Plucked Guitar String</div>
      <p><span class="example-step-label">Problem:</span> A guitar string of length $L = 65.0\text{ cm}$ and fundamental frequency $f_1 = 110\text{ Hz}$ is plucked at $x_0 = 13.0\text{ cm}$ from the bridge. Which harmonic frequencies are completely absent from the resulting tone?</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Plucking ratio: $\frac{x_0}{L} = \frac{13.0}{65.0} = \frac{1}{5}$.<br>
        Harmonic amplitude vanishes when $\sin\!\left(\frac{n\pi x_0}{L}\right) = \sin\!\left(\frac{n\pi}{5}\right) = 0 \implies n = 5, 10, 15, \dots$<br>
        Thus frequencies $550\text{ Hz}, 1100\text{ Hz}, 1650\text{ Hz}, \dots$ are completely absent.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 2.12 — Power Ratio in a Square Wave's Harmonics</div>
      <p><span class="example-step-label">Problem:</span> Using the Fourier series of a square wave of amplitude $h$, find the ratio of power carried by the 3rd harmonic to the fundamental ($n=1$).</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Harmonic amplitudes are $b_1 = \frac{4h}{\pi}$ and $b_3 = \frac{4h}{3\pi} = \frac{1}{3}b_1$.<br>
        Since power is proportional to amplitude squared ($P_n \propto b_n^2$), $\frac{P_3}{P_1} = \left(\frac{b_3}{b_1}\right)^2 = \left(\frac{1}{3}\right)^2 = \frac{1}{9}$ ($11.1\%$).</p>
    </div>

    <div class="quiz-box" data-quiz>
      <div class="quiz-title">Chapter 2 Concept Check</div>
      <div class="quiz-q" data-answer="1" data-explanation="Velocity and average power absorbed peak exactly at the undamped natural frequency ω = ω₀, where phase lag δ = π/2.">
        <div class="quiz-q-prompt">1. At what driving frequency $\omega$ does a damped driven oscillator absorb maximum average power from the driver?</div>
        <div class="quiz-options">
          <button type="button" class="quiz-opt">A) $\omega = \sqrt{\omega_0^2 - 2\gamma^2}$</button>
          <button type="button" class="quiz-opt">B) $\omega = \omega_0$</button>
          <button type="button" class="quiz-opt">C) $\omega = \sqrt{\omega_0^2 - \gamma^2}$</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
      <div class="quiz-q" data-answer="0" data-explanation="A half-wave symmetric function f(t + T/2) = −f(t) has zero even harmonics; only odd harmonics n = 1, 3, 5… survive.">
        <div class="quiz-q-prompt">2. Which harmonics appear in the Fourier expansion of a symmetric square wave?</div>
        <div class="quiz-options">
          <button type="button" class="quiz-opt">A) Only odd harmonics ($n = 1, 3, 5, \dots$)</button>
          <button type="button" class="quiz-opt">B) Only even harmonics ($n = 2, 4, 6, \dots$)</button>
          <button type="button" class="quiz-opt">C) All integer harmonics ($n = 1, 2, 3, \dots$)</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
    </div>

    <details class="book-details">
      <summary>End-of-Chapter 2 Numerical Practice Problems (Click to view &amp; check solutions)</summary>
      <ol>
        <li><strong>Problem 2.1:</strong> A damped oscillator ($m = 0.40\text{ kg}$, $k = 100\text{ N m}^{-1}$) has quality factor $Q = 25$. Find its damping coefficient $b$ and energy relaxation time $\tau$.<br>
          <em>Solution:</em> $\omega_0 = \sqrt{100/0.40} = 15.81\text{ rad s}^{-1}$; $Q = \frac{\omega_0 m}{b} \implies b = \frac{15.81(0.40)}{25} = 0.253\text{ N s m}^{-1}$; $\tau = \frac{Q}{\omega_0} = \frac{25}{15.81} = 1.58\text{ s}$.</li>
        <li><strong>Problem 2.2:</strong> A $1.20\text{ m}$ string of mass $6.0\text{ g}$ vibrates in its 3rd harmonic at $150\text{ Hz}$. Find the wave speed and string tension.<br>
          <em>Solution:</em> $\lambda_3 = \frac{2L}{3} = 0.80\text{ m} \implies v = f\lambda = 150(0.80) = 120\text{ m s}^{-1}$; $\mu = \frac{0.0060}{1.20} = 0.0050\text{ kg m}^{-1} \implies T = \mu v^2 = 0.0050(14400) = 72.0\text{ N}$.</li>
      </ol>
    </details>
  </section>

  <nav class="chapter-nav" aria-label="Chapter 2 navigation">
    <a href="#ch1">← Prev: Chapter 1 — Mechanics &amp; Gravitation</a>
    <a href="#ch3">Next: Chapter 3 — Heat &amp; Thermodynamics →</a>
  </nav>
</article>
`;
