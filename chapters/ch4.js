window.BOOK_CHAPTERS.ch4 = String.raw`
<article class="chapter" id="ch4">
  <header class="chapter-header">
    <p class="chapter-unit">Unit IV · Saha &amp; Srivastava · Resnick, Halliday &amp; Krane (Vol. 2)</p>
    <h2 class="chapter-title">4. Thermal Radiation &amp; Master Reference</h2>
  </header>

  <p class="chapter-lead">
    Thermal radiation propagates across vacuum as electromagnetic waves emitted by the thermal agitation of matter. Explaining the universal spectral distribution of cavity blackbody radiation exposed the fatal Ultraviolet Catastrophe of classical physics and birthed Max Planck's quantum hypothesis $\varepsilon = nh\nu$ in 1900.
  </p>

  <div class="objectives-box">
    <span class="box-label">Chapter 4 Learning Objectives</span>
    <ul>
      <li>Define blackbody absorptivity, Féry's cavity realization, and derive Kirchhoff's law of thermal radiation and its explanation of solar Fraunhofer lines.</li>
      <li>Apply the Stefan–Boltzmann law, Prevost's heat exchange, Newton's cooling limit, and Wien's displacement and distribution laws to stellar and planetary radiation.</li>
      <li>Derive the classical Rayleigh–Jeans formula from electromagnetic cavity mode density and explain the Ultraviolet Catastrophe.</li>
      <li>Derive Planck's quantum radiation formula and mathematically recover Rayleigh–Jeans, Wien's laws, and the Stefan–Boltzmann constant $\sigma$ from it.</li>
    </ul>
  </div>

  <div class="must">
    <h3 class="mh">Chapter 4 Core Blueprint (Must-Know)</h3>
    <ul>
      <li><strong>Kirchhoff's Law:</strong> $\frac{e_\lambda}{a_\lambda} = E_\lambda(T)$ (good absorbers are good emitters; for a blackbody $a_\lambda = 1$).</li>
      <li><strong>Stefan–Boltzmann Law:</strong> $E = \sigma T^4$ ($\sigma = 5.670 \times 10^{-8}\text{ W m}^{-2}\text{ K}^{-4}$); net radiative loss $P_{\text{net}} = e\sigma A(T^4 - T_0^4)$.</li>
      <li><strong>Wien's Displacement Law:</strong> $\lambda_m T = b = 2.898 \times 10^{-3}\text{ m K}$; peak spectral emission $E_{\lambda_m} \propto T^5$.</li>
      <li><strong>Rayleigh–Jeans Law:</strong> $u_\lambda\,d\lambda = \frac{8\pi k_B T}{\lambda^4}\,d\lambda$ (valid for $\lambda \gg \frac{hc}{k_B T}$; diverges as $\lambda \to 0$).</li>
      <li><strong>Planck's Radiation Law:</strong> $\varepsilon_n = nh\nu$; $u_\lambda\,d\lambda = \frac{8\pi hc}{\lambda^5}\frac{1}{e^{hc/(\lambda k_B T)} - 1}\,d\lambda$ with $\sigma = \frac{2\pi^5 k_B^4}{15 c^2 h^3}$.</li>
    </ul>
  </div>

  <!-- 4.1 BLACKBODY RADIATION & KIRCHHOFF'S LAW -->
  <section class="section-block" id="s4-1">
    <div class="section-head-row">
      <h3 class="section-title">4.1 Blackbody Radiation &amp; Kirchhoff's Law</h3>
    </div>
    <p class="bridge">
      Every body at $T > 0\text{ K}$ emits and absorbs thermal radiation. Inside an isothermal cavity, radiation reaches a universal equilibrium spectrum independent of wall composition.
    </p>

    <p>
      For incident radiation of wavelength $\lambda$, energy conservation requires $a_\lambda + r_\lambda + t_\lambda = 1$ (absorptivity + reflectivity + transmissivity). A <strong>perfect blackbody</strong> has $a_\lambda = 1, r_\lambda = t_\lambda = 0$ at all wavelengths, realized experimentally by <strong>Féry's hollow cavity</strong>: a small pinhole opening into a blackened isothermal enclosure with an internal conical baffle opposite the aperture so entering rays suffer near-total absorption via multiple reflections. Spectral emissive power $E_\lambda$ relates to cavity energy density $u_\lambda$ via $E_\lambda = \frac{c}{4}u_\lambda$.
    </p>

    <div class="env-law">
      <div class="env-header"><span>Law 4.1 — Kirchhoff's Law of Thermal Radiation</span></div>
      <div class="env-body">
        At a given temperature $T$ and wavelength $\lambda$, the ratio of spectral emissive power $e_\lambda$ to spectral absorptivity $a_\lambda$ is identical for all bodies and equals the spectral emissive power $E_\lambda(T)$ of a perfect blackbody:
        $$\frac{e_\lambda}{a_\lambda} = E_\lambda(T) \implies e_\lambda = a_\lambda E_\lambda(T)$$
      </div>
    </div>

    <div class="env-proof">
      <span class="proof-title">Proof of Kirchhoff's Law &amp; Fraunhofer Lines:</span>
      Suspend an arbitrary body inside an evacuated isothermal blackbody enclosure at temperature $T$. In thermal equilibrium, energy emitted at wavelength $\lambda$ must equal energy absorbed: $e_\lambda\,d\lambda = a_\lambda E_\lambda(T)\,d\lambda \implies \frac{e_\lambda}{a_\lambda} = E_\lambda(T)$. Consequently, good absorbers are strong emitters (and shiny reflectors $a_\lambda \approx 0$ are poor emitters). In the Sun, cooler gases in the outer chromosphere strongly absorb the exact spectral lines they emit when hot, creating dark <strong>Fraunhofer absorption lines</strong> against the continuous photosphere spectrum. <span class="qed">$\blacksquare$</span>
    </div>

    <div class="example-box">
      <div class="example-head">Example 4.1 — Kirchhoff's Law &amp; Spectral Emissivity</div>
      <p><span class="example-step-label">Problem:</span> At $T = 1500\text{ K}$ and $\lambda = 2.0\,\mu\text{m}$, a blackbody emits $E_\lambda = 4.20 \times 10^{10}\text{ W m}^{-3}$. A polished tungsten strip at $1500\text{ K}$ reflects $65\%$ and transmits $0\%$ at $2.0\,\mu\text{m}$. Find its spectral emissive power $e_\lambda$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Absorptivity: $a_\lambda = 1 - r_\lambda - t_\lambda = 1 - 0.65 - 0 = 0.35$.<br>
        By Kirchhoff's Law: $e_\lambda = a_\lambda E_\lambda = 0.35(4.20 \times 10^{10}) = 1.47 \times 10^{10}\text{ W m}^{-3}$.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 4.2 — Féry Cavity Aperture vs. Lampblack Surface</div>
      <p><span class="example-step-label">Problem:</span> If the inner wall of a spherical Féry cavity has absorptivity $a = 0.90$ and the pinhole area is $0.010$ of the total inner surface area, estimate the effective absorptivity of the pinhole aperture.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        A ray entering the pinhole hits the back wall ($90\%$ absorbed, $10\%$ scattered diffusely); of the scattered $10\%$, only $1\%$ escapes through the pinhole on the next bounce, so escaped fraction is $\approx (1 - a)\frac{A_{\text{hole}}}{A_{\text{wall}}} = (0.10)(0.010) = 0.0010$, giving effective absorptivity $a_{\text{eff}} \approx 1 - 0.0010 = 0.999$.</p>
    </div>
  </section>

  <!-- 4.2 STEFAN-BOLTZMANN & WIEN'S LAWS -->
  <section class="section-block" id="s4-2">
    <div class="section-head-row">
      <h3 class="section-title">4.2 Stefan–Boltzmann &amp; Wien's Displacement Laws</h3>
    </div>
    <p class="bridge">
      Classical thermodynamics combined with electromagnetic radiation pressure ($P = \frac{1}{3}u$) established both the $T^4$ total power law and the $\lambda_m T = \text{const}$ peak wavelength shift.
    </p>

    <ul>
      <li><strong>Stefan–Boltzmann Law &amp; Prevost Exchange:</strong> Total blackbody radiant flux is $E = \sigma T^4$ ($\sigma = 5.670 \times 10^{-8}\text{ W m}^{-2}\text{ K}^{-4}$). By Prevost's theory of heat exchange, a body of emissivity $e$ and area $A$ at $T$ in surroundings at $T_0$ loses net power $P_{\text{net}} = e\sigma A(T^4 - T_0^4)$, which reduces to Newton's cooling law $P_{\text{net}} \approx 4e\sigma A T_0^3(T - T_0)$ when $|T - T_0| \ll T_0$.</li>
      <li><strong>Wien's Displacement &amp; Distribution Laws:</strong> Reversible adiabatic expansion of cavity radiation forces $u_\lambda\,d\lambda = \lambda^{-5}f(\lambda T)\,d\lambda$. Maximizing $u_\lambda$ yields <strong>Wien's Displacement Law</strong> $\lambda_m T = b = 2.898 \times 10^{-3}\text{ m K}$. Wien's empirical distribution $u_\lambda\,d\lambda = \frac{c_1}{\lambda^5}e^{-c_2/(\lambda T)}\,d\lambda$ fits short wavelengths well but underpredicts infrared intensities.</li>
    </ul>

    <div class="example-box">
      <div class="example-head">Example 4.3 — Solar Surface Temperature &amp; Stellar Radius</div>
      <p><span class="example-step-label">Problem:</span> Sunlight peaks at $\lambda_m = 500\text{ nm}$ and delivers solar constant $S = 1360\text{ W m}^{-2}$ at Earth's orbital distance $r = 1.50 \times 10^{11}\text{ m}$. Estimate the Sun's surface temperature $T_\odot$ and radius $R_\odot$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        $T_\odot = \frac{b}{\lambda_m} = \frac{2.898 \times 10^{-3}}{500 \times 10^{-9}} = 5796\text{ K}$.<br>
        Total solar luminosity: $L_\odot = 4\pi r^2 S = 4\pi(1.50 \times 10^{11})^2(1360) = 3.845 \times 10^{26}\text{ W}$.<br>
        Using $L_\odot = 4\pi R_\odot^2 \sigma T_\odot^4 \implies R_\odot = \sqrt{\frac{3.845 \times 10^{26}}{4\pi(5.67 \times 10^{-8})(5796)^4}} = 6.91 \times 10^8\text{ m}$.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 4.4 — Net Radiative Cooling of a Tungsten Filament</div>
      <p><span class="example-step-label">Problem:</span> A lamp filament of surface area $A = 1.2 \times 10^{-4}\text{ m}^2$ and emissivity $e = 0.40$ operates at $T = 2500\text{ K}$ inside a $300\text{ K}$ room. Find the net power radiated.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        $P_{\text{net}} = e\sigma A(T^4 - T_0^4) = 0.40(5.67 \times 10^{-8})(1.2 \times 10^{-4})(2500^4 - 300^4) \approx 2.722 \times 10^{-12}(3.906 \times 10^{13}) = 106\text{ W}$.</p>
    </div>
  </section>

  <!-- 4.3 RAYLEIGH-JEANS LAW & THE ULTRAVIOLET CATASTROPHE -->
  <section class="section-block" id="s4-3">
    <div class="section-head-row">
      <h3 class="section-title">4.3 Rayleigh–Jeans Law &amp; The Ultraviolet Catastrophe</h3>
    </div>
    <p class="bridge">
      Combining electromagnetic standing wave mode counting with classical equipartition of energy ($k_B T$ per mode) succeeded in the far infrared but predicted infinite ultraviolet energy.
    </p>

    <div class="env-derivation">
      <span class="proof-title">Derivation 4.1 — Cavity Mode Density &amp; Rayleigh–Jeans Formula:</span>
      In a cubical cavity of side $L$, standing waves satisfy $k_x = \frac{n_x\pi}{L}, k_y = \frac{n_y\pi}{L}, k_z = \frac{n_z\pi}{L}$ with $k = \frac{2\pi}{\lambda} = \sqrt{k_x^2 + k_y^2 + k_z^2}$. The number of positive-octant modes up to wavenumber $k$ (times $2$ transverse polarizations) is $N_{\text{tot}} = 2 \cdot \frac{1}{8}\left(\frac{4}{3}\pi k^3\right)\left(\frac{L}{\pi}\right)^3 = \frac{V k^3}{3\pi^2} = \frac{8\pi V}{3\lambda^3}$. Differentiating with respect to $\lambda$ gives mode density per unit volume:
      $$N(\lambda)\,d\lambda = \left|\frac{1}{V}\frac{dN_{\text{tot}}}{d\lambda}\right|d\lambda = \frac{8\pi}{\lambda^4}\,d\lambda$$
      Assigning classical equipartition energy $\langle\varepsilon\rangle = k_B T$ to every mode gives the <strong>Rayleigh–Jeans Law</strong>:
      $$u_\lambda\,d\lambda = \frac{8\pi k_B T}{\lambda^4}\,d\lambda$$
      As $\lambda \to 0$, $u_\lambda \propto \lambda^{-4} \to \infty$ ($\int_0^\infty u_\lambda\,d\lambda = \infty$)—the <strong>Ultraviolet Catastrophe</strong>. <span class="qed">$\blacksquare$</span>
    </div>

    <div class="example-box">
      <div class="example-head">Example 4.5 — Mode Density in the Visible Spectrum</div>
      <p><span class="example-step-label">Problem:</span> Calculate the number of standing electromagnetic modes per cubic meter in a cavity between $\lambda = 499\text{ nm}$ and $\lambda = 501\text{ nm}$ ($\Delta\lambda = 2.0\text{ nm}$).</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        $N(\lambda)\Delta\lambda = \frac{8\pi}{\lambda^4}\Delta\lambda = \frac{8\pi(2.0 \times 10^{-9})}{(5.00 \times 10^{-7})^4} = \frac{5.027 \times 10^{-8}}{6.25 \times 10^{-26}} = 8.04 \times 10^{17}\text{ modes m}^{-3}$.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 4.6 — Breakdown of Rayleigh–Jeans at Short Wavelengths</div>
      <p><span class="example-step-label">Problem:</span> At $T = 3000\text{ K}$, compute the dimensionless ratio $x = \frac{hc}{\lambda k_B T}$ at (a) $\lambda = 100\,\mu\text{m}$ (far IR) and (b) $\lambda = 200\text{ nm}$ (UV) to determine where Rayleigh–Jeans holds.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Using $\frac{hc}{k_B} = 1.439 \times 10^{-2}\text{ m K}$:<br>
        (a) At $100\,\mu\text{m}$: $x = \frac{1.439 \times 10^{-2}}{(10^{-4})(3000)} = 0.048 \ll 1$ (Rayleigh–Jeans accurate within $2.4\%$).<br>
        (b) At $200\text{ nm}$: $x = \frac{1.439 \times 10^{-2}}{(2 \times 10^{-7})(3000)} = 24.0 \gg 1$ (Rayleigh–Jeans overpredicts intensity by factor $\frac{e^{24}-1}{24} \approx 1.1 \times 10^9$!).</p>
    </div>
  </section>

  <!-- 4.4 PLANCK'S QUANTUM RADIATION LAW -->
  <section class="section-block" id="s4-4">
    <div class="section-head-row">
      <h3 class="section-title">4.4 Planck's Quantum Radiation Law</h3>
    </div>
    <p class="bridge">
      Quantizing oscillator energies as $\varepsilon_n = nh\nu$ suppresses high-frequency modes exponentially, curing the ultraviolet catastrophe and unifying all radiation laws into one exact formula.
    </p>

    <figure class="fig">
      <svg viewBox="0 0 480 170" role="img" aria-label="Planck blackbody curve versus Rayleigh-Jeans ultraviolet divergence">
        <line x1="42" y1="142" x2="435" y2="142" class="a"/>
        <line x1="42" y1="14" x2="42" y2="146" class="a"/>
        <text x="392" y="157" class="tm">Wavelength λ</text>
        <text x="14" y="24" class="tm">u_λ</text>
        <path d="M 88 18 Q 116 95, 222 128 T 420 140" class="d"/>
        <text x="112" y="30" class="tm">Rayleigh–Jeans (classical ∞)</text>
        <path d="M 42 142 Q 72 140, 96 60 Q 114 22, 134 44 Q 178 110, 420 140" class="c"/>
        <text x="145" y="54" class="t" fill="var(--accent)">Planck Law (T₂ &gt; T₁)</text>
        <path d="M 42 142 Q 96 140, 146 94 Q 172 78, 200 96 Q 258 130, 420 141" class="c2"/>
        <text x="208" y="92" class="t" fill="var(--warn-border)">Planck Law (T₁)</text>
      </svg>
      <figcaption>Fig. 4.1 — Planck's quantum spectral distribution $u_\lambda$ vs. classical Rayleigh–Jeans divergence.</figcaption>
    </figure>

    <div class="env-derivation">
      <span class="proof-title">Derivation 4.2 — Planck's Law &amp; Recovery of Classical Limits:</span>
      Restricting oscillator energies to $\varepsilon_n = nh\nu$ ($n = 0, 1, 2, \dots$; $h = 6.626 \times 10^{-34}\text{ J s}$) and weighting by Boltzmann probabilities $P_n \propto e^{-nh\nu/(k_B T)}$ (with $y = e^{-h\nu/(k_B T)}$) gives average energy:
      $$\langle\varepsilon\rangle = \frac{\sum_{n=0}^{\infty} nh\nu\,y^n}{\sum_{n=0}^{\infty} y^n} = \frac{h\nu\,y / (1 - y)^2}{1 / (1 - y)} = \frac{h\nu}{e^{h\nu/(k_B T)} - 1}$$
      Multiplying by $N(\lambda)\,d\lambda = \frac{8\pi}{\lambda^4}\,d\lambda$ (with $\nu = c/\lambda$) yields <strong>Planck's Radiation Law</strong>:
      $$u_\lambda\,d\lambda = \frac{8\pi h c}{\lambda^5}\frac{1}{e^{hc/(\lambda k_B T)} - 1}\,d\lambda \qquad \left(\text{or } u_\nu\,d\nu = \frac{8\pi h\nu^3}{c^3}\frac{1}{e^{h\nu/(k_B T)} - 1}\,d\nu\right)$$
      <ul>
        <li><strong>Long-$\lambda$ Limit ($x = \frac{hc}{\lambda k_B T} \ll 1$):</strong> $e^x - 1 \approx x \implies u_\lambda \to \frac{8\pi k_B T}{\lambda^4}$ (<strong>Rayleigh–Jeans Law</strong>).</li>
        <li><strong>Short-$\lambda$ Limit ($x \gg 1$):</strong> $e^x - 1 \approx e^x \implies u_\lambda \to \frac{8\pi hc}{\lambda^5}e^{-hc/(\lambda k_B T)}$ (<strong>Wien's Distribution</strong>).</li>
        <li><strong>Peak Wavelength ($\frac{du_\lambda}{d\lambda} = 0$):</strong> $(5 - x)e^x = 5 \implies x = 4.9651 \implies \lambda_m T = \frac{hc}{4.9651 k_B} = 2.898 \times 10^{-3}\text{ m K}$ (<strong>Wien's Displacement Law</strong>).</li>
        <li><strong>Total Energy Integral:</strong> $u = \int_0^\infty u_\lambda\,d\lambda = \frac{8\pi k_B^4 T^4}{c^3 h^3}\int_0^\infty \frac{x^3}{e^x - 1}\,dx = \frac{8\pi^5 k_B^4}{15 c^3 h^3}T^4 \implies E = \frac{c}{4}u = \sigma T^4$ with $\sigma = \frac{2\pi^5 k_B^4}{15 c^2 h^3} = 5.670 \times 10^{-8}\text{ W m}^{-2}\text{ K}^{-4}$ (<strong>Stefan–Boltzmann Law</strong>). <span class="qed">$\blacksquare$</span></li>
      </ul>
    </div>

    <!-- Interactive Simulation Lab 4.1 -->
    <div class="sim-lab" data-sim="blackbody"></div>

    <div class="example-box">
      <div class="example-head">Example 4.7 — Cosmic Microwave Background (CMB) Peak Wavelength</div>
      <p><span class="example-step-label">Problem:</span> The Cosmic Microwave Background fills the universe as a nearly ideal blackbody at $T = 2.725\text{ K}$. Find its peak emission wavelength $\lambda_m$ and total energy density $u$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        $\lambda_m = \frac{2.898 \times 10^{-3}}{2.725} = 1.063 \times 10^{-3}\text{ m} = 1.06\text{ mm}$ (microwave band).<br>
        Energy density: $u = \frac{4\sigma}{c}T^4 = \frac{4(5.67 \times 10^{-8})}{3.00 \times 10^8}(2.725)^4 = 4.17 \times 10^{-14}\text{ J m}^{-3}$.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 4.8 — Computing Stefan's Constant $\sigma$ from Fundamental Constants</div>
      <p><span class="example-step-label">Problem:</span> Verify the numerical value of $\sigma = \frac{2\pi^5 k_B^4}{15 c^2 h^3}$ using $k_B = 1.3806 \times 10^{-23}\text{ J K}^{-1}$, $c = 2.9979 \times 10^8\text{ m s}^{-1}$, and $h = 6.6261 \times 10^{-34}\text{ J s}$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Numerator: $2\pi^5 k_B^4 = 2(306.02)(1.3806 \times 10^{-23})^4 = 2.222 \times 10^{-89}$.<br>
        Denominator: $15 c^2 h^3 = 15(2.9979 \times 10^8)^2(6.6261 \times 10^{-34})^3 = 3.919 \times 10^{-82}$.<br>
        Ratio: $\sigma = \frac{2.222 \times 10^{-89}}{3.919 \times 10^{-82}} = 5.670 \times 10^{-8}\text{ W m}^{-2}\text{ K}^{-4}$.</p>
    </div>

    <div class="quiz-box" data-quiz>
      <div class="quiz-title">Chapter 4 Concept Check</div>
      <div class="quiz-q" data-answer="1" data-explanation="By Wien's law λ_m T = b, doubling T halves λ_m (300 nm); by Stefan-Boltzmann E = σT⁴, doubling T increases power by 2⁴ = 16.">
        <div class="quiz-q-prompt">1. If a blackbody's absolute temperature $T$ is doubled, what happens to its peak wavelength $\lambda_m$ and total radiated flux $E$?</div>
        <div class="quiz-options">
          <button type="button" class="quiz-opt">A) $\lambda_m$ doubles and $E$ increases by $4\times$</button>
          <button type="button" class="quiz-opt">B) $\lambda_m$ halves and $E$ increases by $16\times$</button>
          <button type="button" class="quiz-opt">C) $\lambda_m$ quarters and $E$ increases by $16\times$</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
      <div class="quiz-q" data-answer="2" data-explanation="In the long-wavelength limit hc / (λ k_B T) ≪ 1, exp(x) − 1 ≈ x, reducing Planck's law to the Rayleigh-Jeans formula 8π k_B T / λ⁴.">
        <div class="quiz-q-prompt">2. Which classical formula does Planck's radiation law reduce to in the long-wavelength limit ($\lambda \gg \frac{hc}{k_B T}$)?</div>
        <div class="quiz-options">
          <button type="button" class="quiz-opt">A) Wien's exponential distribution law</button>
          <button type="button" class="quiz-opt">B) Newton's law of cooling</button>
          <button type="button" class="quiz-opt">C) Rayleigh–Jeans law</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
    </div>

    <details class="book-details">
      <summary>End-of-Chapter 4 Numerical Practice Problems (Click to view &amp; check solutions)</summary>
      <ol>
        <li><strong>Problem 4.1:</strong> A star's spectrum peaks at $\lambda_m = 290\text{ nm}$. Find its surface temperature and total power radiated per square meter.<br>
          <em>Solution:</em> $T = \frac{2.898 \times 10^{-3}}{290 \times 10^{-9}} \approx 1.00 \times 10^4\text{ K}$; $E = \sigma T^4 = 5.67 \times 10^{-8}(10^4)^4 = 5.67 \times 10^8\text{ W m}^{-2}$.</li>
        <li><strong>Problem 4.2:</strong> What is the energy in electron-volts ($\text{eV}$) of one Planck quantum of green light ($\lambda = 500\text{ nm}$, $1\text{ eV} = 1.602 \times 10^{-19}\text{ J}$)?<br>
          <em>Solution:</em> $\varepsilon = \frac{hc}{\lambda} = \frac{(6.626 \times 10^{-34})(3.00 \times 10^8)}{500 \times 10^{-9}} = 3.976 \times 10^{-19}\text{ J} = 2.48\text{ eV}$.</li>
      </ol>
    </details>
  </section>

  <!-- 4.5 CONSOLIDATED FORMULA SHEET & MASTER GLOSSARY -->
  <section class="section-block keep-in-rev" id="s4-5">
    <div class="section-head-row">
      <h3 class="section-title">4.5 Consolidated Master Formula Sheet &amp; A–Z Glossary</h3>
    </div>

    <div class="tw keep-in-rev">
      <table>
        <thead>
          <tr>
            <th>Course Unit</th>
            <th>Essential Governing Equations</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Unit I · Mechanics</strong></td>
            <td>$\vec{a} = \frac{dv}{dt}\hat{T} + \frac{v^2}{R}\hat{N}$; $\;y = x\tan\theta_0 - \frac{gx^2}{2v_0^2\cos^2\theta_0}$; $\;T = \frac{2v_0\sin\theta_0}{g}$; $\;H = \frac{v_0^2\sin^2\theta_0}{2g}$; $\;R = \frac{v_0^2\sin 2\theta_0}{g}$; $\;\vec{F} = \frac{d\vec{p}}{dt}$; $\;W_{\text{net}} = \Delta K$; $\;\vec{F}_g = -\frac{GMm}{r^2}\hat{r}$; $\;v_e = \sqrt{\frac{2GM}{R}}$; $\;T^2 = \frac{4\pi^2}{GM}a^3$; $\;E = -\frac{GMm}{2a}$.</td>
          </tr>
          <tr>
            <td><strong>Unit II · Waves</strong></td>
            <td>$\ddot{x} + \omega_0^2 x = 0$; $\;E = \frac{1}{2}kA^2$; $\;\omega_d = \sqrt{\omega_0^2 - \gamma^2}$; $\;Q = \frac{\omega_0}{2\gamma} = \frac{\pi}{\Lambda}$; $\;A(\omega) = \frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2 + 4\gamma^2\omega^2}}$; $\;v_{\text{str}} = \sqrt{\frac{T}{\mu}}$; $\;v_{\text{gas}} = \sqrt{\frac{\gamma P}{\rho}}$; $\;f_{\text{beat}} = |f_1 - f_2|$; $\;f' = f\left(\frac{v \pm v_o}{v \mp v_s}\right)$; $\;f(t) = \frac{a_0}{2} + \sum(a_n\cos n\omega t + b_n\sin n\omega t)$.</td>
          </tr>
          <tr>
            <td><strong>Unit III · Thermo</strong></td>
            <td>$P = \frac{1}{3}\rho v_{\text{rms}}^2$; $\;\langle\varepsilon_{\text{tr}}\rangle = \frac{3}{2}k_B T$; $\;C_V = \frac{f}{2}R$; $\;C_P - C_V = R$; $\;\gamma = 1 + \frac{2}{f}$; $\;\lambda = \frac{1}{\sqrt{2}\pi n d^2}$; $\;\delta Q = dU + P\,dV$; $\;PV^\gamma = \text{const}$; $\;\eta_C = 1 - \frac{T_2}{T_1}$; $\;\Delta S = \int \frac{\delta Q_{\text{rev}}}{T}$; $\;S = k_B\ln\Omega$.</td>
          </tr>
          <tr>
            <td><strong>Unit IV · Radiation</strong></td>
            <td>$\frac{e_\lambda}{a_\lambda} = E_\lambda(T)$; $\;E = \sigma T^4$; $\;P_{\text{net}} = e\sigma A(T^4 - T_0^4)$; $\;\lambda_m T = 2.898 \times 10^{-3}\text{ m K}$; $\;u_\lambda = \frac{8\pi hc}{\lambda^5(e^{hc/(\lambda k_B T)} - 1)}$; $\;\sigma = \frac{2\pi^5 k_B^4}{15 c^2 h^3}$.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3>Master A–Z Physics Glossary</h3>
    <dl>
      <dt><strong>Adiabatic Process</strong></dt>
      <dd>A thermodynamic process with zero heat exchange ($\delta Q = 0$), obeying $PV^\gamma = \text{const}$ for an ideal gas.</dd>
      <dt><strong>Blackbody</strong></dt>
      <dd>An idealized body that absorbs $100\%$ of incident electromagnetic radiation at all wavelengths ($a_\lambda = 1$) and emits the maximum possible thermal spectrum $E_\lambda(T)$.</dd>
      <dt><strong>Carnot Cycle</strong></dt>
      <dd>A four-step reversible cycle (two isotherms, two adiabats) establishing the maximum thermal efficiency $\eta = 1 - T_2/T_1$ between temperatures $T_1$ and $T_2$.</dd>
      <dt><strong>Central Force</strong></dt>
      <dd>A force $\vec{F} = f(r)\hat{r}$ directed along the radial line to a fixed point, conserving angular momentum $\vec{L}$ and confining motion to a plane.</dd>
      <dt><strong>Entropy ($S$)</strong></dt>
      <dd>A thermodynamic state function defined by $dS = \delta Q_{\text{rev}}/T$ (and microscopically $S = k_B\ln\Omega$) that never decreases in an isolated system.</dd>
      <dt><strong>Equipartition of Energy</strong></dt>
      <dd>The classical theorem assigning $\frac{1}{2}k_B T$ of average thermal energy to every independent quadratic degree of freedom at temperature $T$.</dd>
      <dt><strong>Fourier's Theorem</strong></dt>
      <dd>The mathematical theorem expressing any piecewise-smooth periodic waveform of frequency $\omega$ as a sum of harmonics $n\omega$ ($n = 1, 2, 3, \dots$).</dd>
      <dt><strong>Kirchhoff's Law</strong></dt>
      <dd>At thermal equilibrium, the ratio of spectral emissive power to absorptivity $e_\lambda / a_\lambda = E_\lambda(T)$ is universal for all materials.</dd>
      <dt><strong>Laplace's Correction</strong></dt>
      <dd>Replacing Newton's isothermal bulk modulus $P$ with the adiabatic bulk modulus $\gamma P$ in $v = \sqrt{\gamma P/\rho}$ for sound waves in gases.</dd>
      <dt><strong>Mean Free Path ($\lambda$)</strong></dt>
      <dd>The average distance traveled by a gas molecule between successive elastic collisions: $\lambda = (\sqrt{2}\pi n d^2)^{-1}$.</dd>
      <dt><strong>Planck's Quantum Hypothesis</strong></dt>
      <dd>The postulate that electromagnetic cavity oscillators exchange energy only in discrete quanta $\varepsilon_n = nh\nu$, resolving the Ultraviolet Catastrophe.</dd>
      <dt><strong>Quality Factor ($Q$)</strong></dt>
      <dd>A dimensionless measure of oscillator sharpness and low damping: $Q = \frac{\omega_0}{2\gamma} = \frac{\omega_0}{\Delta\omega} = \frac{\pi}{\Lambda}$.</dd>
      <dt><strong>Resonance</strong></dt>
      <dd>Large-amplitude oscillation occurring when an external driving frequency matches a system's natural frequency ($\omega = \omega_0$ for velocity/power resonance).</dd>
      <dt><strong>Shell Theorem</strong></dt>
      <dd>Newton's theorem proving that a uniform spherical shell attracts external masses as a point mass at its center while exerting zero force inside.</dd>
      <dt><strong>Ultraviolet Catastrophe</strong></dt>
      <dd>The unphysical prediction of the classical Rayleigh–Jeans law that blackbody spectral energy density diverges as $\lambda^{-4} \to \infty$ at short wavelengths.</dd>
      <dt><strong>Wien's Displacement Law</strong></dt>
      <dd>The inverse relation $\lambda_m T = 2.898 \times 10^{-3}\text{ m K}$ between a blackbody's peak emission wavelength and its absolute temperature.</dd>
    </dl>
  </section>

  <nav class="chapter-nav" aria-label="Chapter 4 navigation">
    <a href="#ch3">← Prev: Chapter 3 — Heat &amp; Thermodynamics</a>
    <a href="#ch0">↑ Back to Front Matter</a>
  </nav>
</article>
`;
