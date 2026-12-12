window.BOOK_CHAPTERS.ch3 = String.raw`
<article class="chapter" id="ch3">
  <header class="chapter-header">
    <p class="chapter-unit">Unit III · Saha &amp; Srivastava · Resnick, Halliday &amp; Krane</p>
    <h2 class="chapter-title">3. Heat &amp; Thermodynamics</h2>
  </header>

  <p class="chapter-lead">
    Thermodynamics bridges two complementary descriptions of matter: the <em>microscopic</em> statistical mechanics of Kinetic Theory, which derives pressure, temperature, and specific heats from molecular collisions, and the <em>macroscopic</em> laws of energy conservation and entropy, which govern heat engines, refrigerators, and the arrow of time.
  </p>

  <div class="objectives-box">
    <span class="box-label">Chapter 3 Learning Objectives</span>
    <ul>
      <li>Define the absolute thermodynamic temperature scale via the triple point of water and constant-volume ideal gas thermometry, and solve thermal expansion, calorimetry, and conduction problems.</li>
      <li>Derive ideal gas pressure $P = \frac{1}{3}\rho v_{\text{rms}}^2$, compare $v_p, \bar{v}, v_{\text{rms}}$, and apply Equipartition of Energy to calculate $C_V, C_P, \gamma$.</li>
      <li>Apply the First Law ($\delta Q = dU + P\,dV$) to isochoric, isobaric, isothermal, and adiabatic processes, and derive Mayer's relation $C_P - C_V = R$.</li>
      <li>Prove the equivalence of the Kelvin–Planck and Clausius statements of the Second Law and derive Carnot engine efficiency and refrigerator COP.</li>
      <li>Compute entropy changes $\Delta S$ across phase changes, heating, ideal gas paths, and free expansion, and interpret $T$–$S$ diagrams.</li>
    </ul>
  </div>

  <div class="must">
    <h3 class="mh">Chapter 3 Core Blueprint (Must-Know)</h3>
    <ul>
      <li><strong>Thermometry &amp; Heat Transfer:</strong> $T_{\text{tr}} = 273.16\text{ K}$; $\Delta L = \alpha L_0 \Delta T$ ($\gamma_V \approx 3\alpha$); $Q = mc\Delta T = mL$; conduction $\frac{dQ}{dt} = -kA\frac{dT}{dx}$.</li>
      <li><strong>Kinetic Theory:</strong> $P = \frac{1}{3}\rho v_{\text{rms}}^2$; $\langle\varepsilon_{\text{tr}}\rangle = \frac{3}{2}k_B T$; $v_p : \bar{v} : v_{\text{rms}} = \sqrt{2} : \sqrt{8/\pi} : \sqrt{3}$; $C_V = \frac{f}{2}R$, $C_P = C_V + R$, $\gamma = 1 + \frac{2}{f}$; mean free path $\lambda = \frac{1}{\sqrt{2}\pi n d^2}$.</li>
      <li><strong>First Law:</strong> $\delta Q = dU + P\,dV$; Adiabatic $PV^\gamma = \text{const}$, $TV^{\gamma-1} = \text{const}$, $W_{\text{ad}} = \frac{P_1 V_1 - P_2 V_2}{\gamma - 1}$.</li>
      <li><strong>Second Law &amp; Carnot:</strong> $\eta_{\text{Carnot}} = 1 - \frac{T_2}{T_1}$; $\text{COP}_{\text{ref}} = \frac{T_2}{T_1 - T_2}$; $\text{COP}_{\text{pump}} = \frac{T_1}{T_1 - T_2}$.</li>
      <li><strong>Entropy:</strong> $dS = \frac{\delta Q_{\text{rev}}}{T}$; $\oint \frac{\delta Q}{T} \le 0$; $\Delta S_{\text{universe}} \ge 0$; Boltzmann $S = k_B\ln\Omega$.</li>
    </ul>
  </div>

  <!-- 3.1 PRINCIPLES OF THERMOMETRY, THERMAL EXPANSION & CALORIMETRY -->
  <section class="section-block" id="s3-1">
    <div class="section-head-row">
      <h3 class="section-title">3.1 Thermometry, Thermal Expansion &amp; Calorimetry</h3>
    </div>
    <p class="bridge">
      Establishing a material-independent temperature scale allows us to quantify thermal expansion in solids and liquids as well as heat exchange by calorimetry, conduction, and convection.
    </p>

    <h3>Gas Thermometry &amp; Standard Thermometers</h3>
    <p>
      Anchored to the triple point of water ($T_{\text{tr}} = 273.16\text{ K}$), the <strong>constant-volume ideal gas temperature</strong> eliminates real-gas virial deviations by extrapolating bulb pressure to zero density:
    </p>
    $$T = 273.16\lim_{P_{\text{tr}}\to 0}\left(\frac{P}{P_{\text{tr}}}\right)\text{ K} \qquad \big(T(\text{K}) = t(^\circ\text{C}) + 273.15\big)$$
    <p>
      Practical secondary standards include the <strong>Platinum Resistance Thermometer</strong> ($R_t = R_0(1 + \alpha t + \beta t^2)$), <strong>Seebeck Thermocouple</strong> ($\mathcal{E} = at + bt^2$), and non-contact <strong>Optical/Radiation Pyrometers</strong> above $800^\circ\text{C}$.
    </p>

    <h3>Thermal Expansion, Calorimetry &amp; Heat Transfer</h3>
    <ul>
      <li><strong>Thermal Expansion:</strong> Linear $\Delta L = \alpha L_0\Delta T$, area $\Delta A = \beta A_0\Delta T$ ($\beta \approx 2\alpha$), volume $\Delta V = \gamma_V V_0\Delta T$ ($\gamma_V \approx 3\alpha$ for isotropic solids).</li>
      <li><strong>Calorimetry (Principle of Mixtures):</strong> In an insulated calorimeter, $\sum Q_{\text{gained}} + \sum Q_{\text{lost}} = 0$, using sensible heat $Q = mc\Delta T$ and latent heat $Q = mL$ ($L_f$ fusion, $L_v$ vaporization).</li>
      <li><strong>Conduction (Fourier's Law) &amp; Convection:</strong> Steady-state conductive heat current through slab thickness $\Delta x$ and area $A$ is $H = \frac{dQ}{dt} = -kA\frac{dT}{dx} = kA\frac{T_H - T_C}{\Delta x}$ ($k =$ thermal conductivity). Convective transfer obeys Newton's cooling law $H = hA(T_s - T_\infty)$.</li>
    </ul>

    <div class="example-box">
      <div class="example-head">Example 3.1 — Platinum Resistance Thermometer Interpolation</div>
      <p><span class="example-step-label">Problem:</span> A PRT has resistance $R_0 = 100.0\,\Omega$ at $0^\circ\text{C}$, $R_{100} = 138.5\,\Omega$ at $100^\circ\text{C}$, and $R_t = 177.0\,\Omega$ in a furnace. Find the platinum-scale temperature $t_P$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        $$t_P = \left(\frac{R_t - R_0}{R_{100} - R_0}\right)\times 100^\circ\text{C} = \left(\frac{177.0 - 100.0}{138.5 - 100.0}\right)\times 100 = \left(\frac{77.0}{38.5}\right)\times 100 = 200.0^\circ\text{C}$$</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 3.2 — Calorimetry Phase Change &amp; Composite Wall Conduction</div>
      <p><span class="example-step-label">Problem:</span> $0.10\text{ kg}$ of ice at $0^\circ\text{C}$ ($L_f = 3.34 \times 10^5\text{ J kg}^{-1}$) is dropped into $0.40\text{ kg}$ of water at $40^\circ\text{C}$ ($c_w = 4186\text{ J kg}^{-1}\text{ K}^{-1}$). Find the final equilibrium temperature $T_f$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Heat needed to melt all ice: $Q_{\text{melt}} = (0.10)(3.34 \times 10^5) = 33400\text{ J}$.<br>
        Available heat cooling water to $0^\circ\text{C}$: $Q_{\text{avail}} = (0.40)(4186)(40) = 66976\text{ J} > 33400\text{ J}$, so all ice melts.<br>
        Energy balance: $33400 + (0.10)(4186)(T_f - 0) = (0.40)(4186)(40 - T_f) \implies 2093 T_f = 33576 \implies T_f = 16.0^\circ\text{C}$.</p>
    </div>
  </section>

  <!-- 3.2 KINETIC THEORY OF GASES -->
  <section class="section-block" id="s3-2">
    <div class="section-head-row">
      <h3 class="section-title">3.2 Kinetic Theory of Gases</h3>
    </div>
    <p class="bridge">
      Kinetic theory connects microscopic molecular collisions directly to pressure, temperature, Maxwell–Boltzmann speed distributions, and specific heat ratios.
    </p>

    <div class="env-derivation">
      <span class="proof-title">Derivation 3.1 — Ideal Gas Pressure &amp; Kinetic Temperature:</span>
      Inside a cube of side $L$ and volume $V = L^3$, $N$ molecules of mass $m$ move randomly. A molecule hitting a wall normal to $x$ rebounds elastically with impulse $\Delta p_x = 2mv_x$ every $\Delta t = 2L/v_x$, exerting average force $F_{x,i} = \frac{mv_{x,i}^2}{L}$. Summing over all $N$ molecules and using isotropy ($\sum v_{x,i}^2 = \frac{1}{3}N v_{\text{rms}}^2$):
      $$P = \frac{\sum F_{x,i}}{L^2} = \frac{Nm v_{\text{rms}}^2}{3L^3} = \frac{1}{3}\rho v_{\text{rms}}^2 \implies PV = \frac{2}{3}N\left(\frac{1}{2}mv_{\text{rms}}^2\right)$$
      Comparing with $PV = Nk_B T$ gives $\langle\varepsilon_{\text{tr}}\rangle = \frac{1}{2}mv_{\text{rms}}^2 = \frac{3}{2}k_B T \implies v_{\text{rms}} = \sqrt{\frac{3k_B T}{m}} = \sqrt{\frac{3RT}{M}}$. <span class="qed">$\blacksquare$</span>
    </div>

    <figure class="fig">
      <svg viewBox="0 0 480 165" role="img" aria-label="Maxwell-Boltzmann speed distribution showing v_p, mean v, and v_rms">
        <line x1="38" y1="138" x2="435" y2="138" class="a"/>
        <line x1="38" y1="14" x2="38" y2="142" class="a"/>
        <text x="410" y="153" class="tm">Speed v</text>
        <text x="14" y="24" class="tm">f(v)</text>
        <path d="M 38 138 C 72 135, 112 24, 155 24 C 198 24, 238 118, 420 137" class="c"/>
        <line x1="155" y1="24" x2="155" y2="138" class="d"/><text x="146" y="152" class="t">v_p</text>
        <line x1="176" y1="36" x2="176" y2="138" class="d"/><text x="170" y="152" class="t">v̄</text>
        <line x1="196" y1="54" x2="196" y2="138" class="d"/><text x="190" y="152" class="t">v_rms</text>
        <text x="248" y="45" class="t" fill="var(--accent)">v_p &lt; v̄ &lt; v_rms</text>
        <text x="248" y="63" class="tm">√2 : √(8/π) : √3</text>
      </svg>
      <figcaption>Fig. 3.1 — Maxwell–Boltzmann speed distribution $f(v) = 4\pi\left(\frac{m}{2\pi k_B T}\right)^{3/2} v^2 e^{-mv^2/(2k_B T)}$.</figcaption>
    </figure>

    <ul>
      <li><strong>Characteristic Speeds:</strong> Most probable $v_p = \sqrt{\frac{2RT}{M}}$; Mean $\bar{v} = \sqrt{\frac{8RT}{\pi M}}$; Root-mean-square $v_{\text{rms}} = \sqrt{\frac{3RT}{M}}$.</li>
      <li><strong>Law of Equipartition of Energy:</strong> Each quadratic degree of freedom $f$ carries $\frac{1}{2}k_B T$ per molecule ($\frac{1}{2}RT$ per mole), giving $U = \frac{f}{2}nRT$, $C_V = \frac{f}{2}R$, $C_P = \left(\frac{f}{2} + 1\right)R$, and $\gamma = 1 + \frac{2}{f}$ ($f=3, \gamma=\frac{5}{3}$ monoatomic; $f=5, \gamma=\frac{7}{5}$ diatomic; $f=6, \gamma=\frac{4}{3}$ non-linear polyatomic).</li>
      <li><strong>Mean Free Path ($\lambda$):</strong> $\lambda = \frac{1}{\sqrt{2}\,\pi n d^2} = \frac{k_B T}{\sqrt{2}\,\pi d^2 P}$ ($d =$ molecular diameter).</li>
    </ul>

    <p>
      <strong>Gas Transport Phenomena <span class="badge-extension">Extension · Beyond Core Syllabus</span>:</strong> Mean free path theory yields viscosity $\eta = \frac{1}{3}\rho\bar{v}\lambda$, thermal conductivity $K = \frac{1}{3}\rho c_v\bar{v}\lambda$, and self-diffusion $D = \frac{1}{3}\bar{v}\lambda$—showing why $\eta$ and $K$ are independent of pressure.
    </p>

    <div class="example-box">
      <div class="example-head">Example 3.3 — Molecular Speeds &amp; Mean Free Path of Nitrogen</div>
      <p><span class="example-step-label">Problem:</span> For $\text{N}_2$ ($M = 0.0280\text{ kg mol}^{-1}$, diameter $d = 3.7 \times 10^{-10}\text{ m}$) at $T = 300\text{ K}$ and $P = 1.013 \times 10^5\text{ Pa}$, compute $v_{\text{rms}}$ and mean free path $\lambda$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        $v_{\text{rms}} = \sqrt{\frac{3(8.314)(300)}{0.0280}} = \sqrt{2.672 \times 10^5} = 517\text{ m s}^{-1}$.<br>
        $\lambda = \frac{k_B T}{\sqrt{2}\pi d^2 P} = \frac{(1.381 \times 10^{-23})(300)}{\sqrt{2}\pi (3.7 \times 10^{-10})^2 (1.013 \times 10^5)} = \frac{4.143 \times 10^{-21}}{6.16 \times 10^{-14}} = 6.7 \times 10^{-8}\text{ m}$ ($67\text{ nm}$).</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 3.4 — Specific Heat Ratio of a Gas Mixture</div>
      <p><span class="example-step-label">Problem:</span> A cylinder contains $2.0\text{ mol}$ of Helium ($\gamma_1 = 5/3$) mixed with $3.0\text{ mol}$ of Oxygen ($\gamma_2 = 7/5$). Find the effective $\gamma_{\text{mix}}$ of the mixture.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        $C_{V,\text{mix}} = \frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2} = \frac{2.0(\frac{3}{2}R) + 3.0(\frac{5}{2}R)}{5.0} = \frac{10.5 R}{5.0} = 2.10 R$.<br>
        $C_{P,\text{mix}} = C_{V,\text{mix}} + R = 3.10 R \implies \gamma_{\text{mix}} = \frac{3.10 R}{2.10 R} = 1.48$.</p>
    </div>
  </section>

  <!-- 3.3 ZEROTH & FIRST LAWS OF THERMODYNAMICS -->
  <section class="section-block" id="s3-3">
    <div class="section-head-row">
      <h3 class="section-title">3.3 Zeroth &amp; First Laws of Thermodynamics</h3>
    </div>
    <p class="bridge">
      The Zeroth Law defines temperature via transitive thermal equilibrium; the First Law enforces energy conservation between heat $\delta Q$, internal energy $dU$, and work $\delta W$.
    </p>

    <div class="env-law">
      <div class="env-header"><span>Law 3.1 — Zeroth &amp; First Laws of Thermodynamics</span></div>
      <div class="env-body">
        <strong>Zeroth Law:</strong> If systems $A$ and $B$ are each in thermal equilibrium with a third system $C$, then $A$ and $B$ are in thermal equilibrium with each other.<br>
        <strong>First Law:</strong> $\delta Q = dU + \delta W = dU + P\,dV$, where $dU$ is an exact differential of state function $U$ ($\oint dU = 0$), while $\delta Q$ and $\delta W$ are path-dependent inexact differentials.
      </div>
    </div>

    <div class="env-derivation">
      <span class="proof-title">Derivation 3.2 — Mayer's Relation ($C_P - C_V = R$) &amp; Adiabatic Relation ($PV^\gamma = \text{const}$):</span>
      <ol>
        <li><strong>Mayer's Relation &amp; Enthalpy ($H = U + PV$):</strong> For $1\text{ mol}$ of ideal gas, $dU = C_V\,dT$ always. At constant pressure, $\delta Q_P = C_P\,dT = dH = dU + P\,dV = C_V\,dT + R\,dT \implies C_P - C_V = R$.</li>
        <li><strong>Adiabatic Process ($\delta Q = 0$):</strong> $0 = nC_V\,dT + \frac{nRT}{V}\,dV \implies \frac{dT}{T} + \frac{R}{C_V}\frac{dV}{V} = 0$. Since $\frac{R}{C_V} = \frac{C_P - C_V}{C_V} = \gamma - 1$, integrating gives $\ln T + (\gamma - 1)\ln V = \text{const} \implies TV^{\gamma - 1} = \text{const}$, and substituting $T = PV/(nR)$ gives $PV^\gamma = \text{const}$. Work done is $W = -\Delta U = nC_V(T_1 - T_2) = \frac{P_1 V_1 - P_2 V_2}{\gamma - 1}$. <span class="qed">$\blacksquare$</span></li>
      </ol>
    </div>

    <div class="tw">
      <table>
        <thead>
          <tr>
            <th>Process</th>
            <th>Law</th>
            <th>$\Delta U$</th>
            <th>Work $W$</th>
            <th>Heat $Q$</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Isochoric</strong> ($V = \text{const}$)</td>
            <td>$P/T = \text{const}$</td>
            <td>$nC_V\Delta T$</td>
            <td>$0$</td>
            <td>$nC_V\Delta T$</td>
          </tr>
          <tr>
            <td><strong>Isobaric</strong> ($P = \text{const}$)</td>
            <td>$V/T = \text{const}$</td>
            <td>$nC_V\Delta T$</td>
            <td>$P\Delta V = nR\Delta T$</td>
            <td>$nC_P\Delta T$</td>
          </tr>
          <tr>
            <td><strong>Isothermal</strong> ($T = \text{const}$)</td>
            <td>$PV = \text{const}$</td>
            <td>$0$</td>
            <td>$nRT\ln(V_2/V_1)$</td>
            <td>$W$</td>
          </tr>
          <tr>
            <td><strong>Adiabatic</strong> ($\delta Q = 0$)</td>
            <td>$PV^\gamma = \text{const}$</td>
            <td>$nC_V(T_2 - T_1)$</td>
            <td>$\frac{P_1 V_1 - P_2 V_2}{\gamma - 1}$</td>
            <td>$0$</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="example-box">
      <div class="example-head">Example 3.5 — Adiabatic Compression in a Diesel Cylinder</div>
      <p><span class="example-step-label">Problem:</span> Air ($\gamma = 1.40$) at $T_1 = 300\text{ K}$ and $P_1 = 1.00\text{ atm}$ is compressed adiabatically to $\frac{1}{16}$ of its initial volume. Find final temperature $T_2$ and pressure $P_2$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        $T_2 = T_1\left(\frac{V_1}{V_2}\right)^{\gamma - 1} = 300(16)^{0.40} = 300(3.031) = 909\text{ K}$ ($636^\circ\text{C}$, hot enough to ignite fuel without a spark plug).<br>
        $P_2 = P_1\left(\frac{V_1}{V_2}\right)^\gamma = 1.00(16)^{1.40} = 48.5\text{ atm}$.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 3.6 — Isothermal vs. Isobaric Work</div>
      <p><span class="example-step-label">Problem:</span> $2.0\text{ mol}$ of an ideal diatomic gas ($C_V = \frac{5}{2}R$) at $300\text{ K}$ expands isobarically to double its volume. Find $W$, $\Delta U$, and $Q$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        Since $V_2 = 2V_1$ at constant $P$, $T_2 = 2T_1 = 600\text{ K} \implies \Delta T = 300\text{ K}$.<br>
        $W = nR\Delta T = 2.0(8.314)(300) = 4988\text{ J}$; $\Delta U = nC_V\Delta T = 2.0(2.5 \times 8.314)(300) = 12471\text{ J}$; $Q = \Delta U + W = 17459\text{ J}$.</p>
    </div>
  </section>

  <!-- 3.4 SECOND LAW, HEAT ENGINES & CARNOT CYCLE -->
  <section class="section-block" id="s3-4">
    <div class="section-head-row">
      <h3 class="section-title">3.4 Second Law, Heat Engines &amp; Carnot Cycle</h3>
    </div>
    <p class="bridge">
      The Second Law forbids $100\%$ conversion of heat into work in a cycle and sets the universal Carnot upper bound on efficiency.
    </p>

    <div class="env-law">
      <div class="env-header"><span>Law 3.2 — Second Law of Thermodynamics (Equivalence Proof)</span></div>
      <div class="env-body">
        <strong>Kelvin–Planck Statement:</strong> No cyclic engine can absorb heat $Q$ from a single reservoir and convert it entirely into work $W = Q$.<br>
        <strong>Clausius Statement:</strong> No cyclic device can transfer heat from a colder body to a hotter body without external work input.<br>
        <em>Proof of Equivalence:</em> If a Clausius violator moves $Q_2$ from $T_2 \to T_1$ with $W=0$, pairing it with a Carnot engine absorbing $Q_1$ from $T_1$, doing $W = Q_1 - Q_2$, and dumping $Q_2$ to $T_2$ leaves $T_2$ unchanged while converting $Q_1 - Q_2$ purely from $T_1$ into work—violating Kelvin–Planck. Conversely, driving a Carnot refrigerator with a Kelvin–Planck violator violates Clausius. <span class="qed">$\blacksquare$</span>
      </div>
    </div>

    <div class="env-derivation">
      <span class="proof-title">Derivation 3.3 — Carnot Cycle Efficiency &amp; Refrigerator COP:</span>
      Along reversible isotherms $A\to B$ at $T_1$ ($Q_1 = nRT_1\ln\frac{V_B}{V_A}$) and $C\to D$ at $T_2$ ($Q_2 = nRT_2\ln\frac{V_C}{V_D}$), connected by adiabats $T_1 V_B^{\gamma-1} = T_2 V_C^{\gamma-1}$ and $T_1 V_A^{\gamma-1} = T_2 V_D^{\gamma-1}$, dividing gives $\frac{V_B}{V_A} = \frac{V_C}{V_D}$. Hence $\frac{Q_2}{Q_1} = \frac{T_2}{T_1}$, yielding:
      $$\eta_{\text{Carnot}} = \frac{W}{Q_1} = 1 - \frac{Q_2}{Q_1} = 1 - \frac{T_2}{T_1}, \qquad \text{COP}_{\text{ref}} = \frac{Q_2}{W} = \frac{T_2}{T_1 - T_2}, \qquad \text{COP}_{\text{pump}} = \frac{T_1}{T_1 - T_2}$$
      By <strong>Carnot's Theorem</strong>, no engine between $T_1$ and $T_2$ can exceed $\eta_{\text{Carnot}}$, and all reversible engines share identical efficiency. (Practical internal combustion cycles include the <strong>Otto cycle</strong> $\eta = 1 - r^{1-\gamma}$ and <strong>Diesel cycle</strong>). <span class="qed">$\blacksquare$</span>
    </div>

    <!-- Interactive Simulation Lab 3.1 -->
    <div class="sim-lab" data-sim="carnot"></div>

    <div class="example-box">
      <div class="example-head">Example 3.7 — Carnot Engine Power &amp; Heat Rejection</div>
      <p><span class="example-step-label">Problem:</span> A Carnot engine operates between $T_1 = 527^\circ\text{C}$ ($800\text{ K}$) and $T_2 = 27^\circ\text{C}$ ($300\text{ K}$), absorbing $Q_1 = 4.00\text{ kJ}$ per cycle. Find efficiency $\eta$, work $W$, and rejected heat $Q_2$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        $\eta = 1 - \frac{300}{800} = 0.625$ ($62.5\%$); $W = \eta Q_1 = 0.625(4.00\text{ kJ}) = 2.50\text{ kJ}$; $Q_2 = Q_1 - W = 1.50\text{ kJ}$.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 3.8 — Carnot Freezer COP</div>
      <p><span class="example-step-label">Problem:</span> An ideal Carnot freezer maintains $-13^\circ\text{C}$ ($260\text{ K}$) in a $27^\circ\text{C}$ ($300\text{ K}$) room. How much electrical work is required to remove $1200\text{ J}$ of heat from the freezer?</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        $\text{COP}_{\text{ref}} = \frac{T_2}{T_1 - T_2} = \frac{260}{300 - 260} = 6.50 \implies W = \frac{Q_2}{\text{COP}} = \frac{1200}{6.50} = 185\text{ J}$.</p>
    </div>
  </section>

  <!-- 3.5 ENTROPY, T-S DIAGRAMS & IRREVERSIBILITY -->
  <section class="section-block" id="s3-5">
    <div class="section-head-row">
      <h3 class="section-title">3.5 Entropy, $T$–$S$ Diagrams &amp; Irreversibility</h3>
    </div>
    <p class="bridge">
      Clausius's theorem turns $\frac{\delta Q_{\text{rev}}}{T}$ into an exact state function—Entropy $S$—whose non-decrease governs every spontaneous process in nature.
    </p>

    <div class="env-theorem">
      <div class="env-header"><span>Theorem 3.1 — Clausius Theorem, Inequality &amp; Entropy Increase</span></div>
      <div class="env-body">
        For any closed cycle, $\oint \frac{\delta Q}{T} \le 0$ (equality holds if and only if the cycle is reversible). Consequently, $dS = \frac{\delta Q_{\text{rev}}}{T}$ defines a state function $S$, and for any isolated system, $\Delta S_{\text{universe}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}} \ge 0$. Microscopically, $S = k_B\ln\Omega$.
      </div>
    </div>

    <figure class="fig">
      <svg viewBox="0 0 480 160" role="img" aria-label="Carnot cycle plotted as a rectangle on a Temperature-Entropy T-S diagram">
        <line x1="45" y1="135" x2="420" y2="135" class="a"/>
        <line x1="45" y1="15" x2="45" y2="138" class="a"/>
        <text x="405" y="150" class="tm">Entropy S</text>
        <text x="16" y="24" class="tm">T</text>
        <rect x="120" y="34" width="190" height="68" fill="rgba(22,78,99,0.14)" stroke="var(--accent)" stroke-width="2.2"/>
        <text x="105" y="30" class="t">A</text><text x="315" y="30" class="t">B (Isothermal T₁)</text>
        <text x="315" y="114" class="t">C</text><text x="105" y="114" class="t">D (Isothermal T₂)</text>
        <text x="172" y="72" class="t">W = (T₁ − T₂)ΔS</text>
      </svg>
      <figcaption>Fig. 3.2 — Carnot Cycle on a $T$–$S$ diagram: two horizontal isotherms and two vertical isentropic adiabats form a rectangle of area $W = \oint T\,dS = (T_1 - T_2)\Delta S$.</figcaption>
    </figure>

    <ul>
      <li><strong>Ideal Gas Entropy Change:</strong> $\Delta S = \int \frac{nC_V\,dT + P\,dV}{T} = nC_V\ln\!\left(\frac{T_2}{T_1}\right) + nR\ln\!\left(\frac{V_2}{V_1}\right) = nC_P\ln\!\left(\frac{T_2}{T_1}\right) - nR\ln\!\left(\frac{P_2}{P_1}\right)$.</li>
      <li><strong>Free Expansion ($V_1 \to V_2$, $\Delta T = 0$):</strong> Replacing the irreversible vacuum expansion with a reversible isotherm gives $\Delta S_{\text{gas}} = nR\ln(V_2/V_1) > 0$, $\Delta S_{\text{surr}} = 0 \implies \Delta S_{\text{universe}} > 0$.</li>
    </ul>

    <p>
      <strong>Maxwell's Thermodynamic Relations <span class="badge-extension">Extension · Beyond Core Syllabus</span>:</strong> Equating mixed second partials of $U, H, F, G$ gives $\left(\frac{\partial T}{\partial V}\right)_S = -\left(\frac{\partial P}{\partial S}\right)_V$, $\left(\frac{\partial T}{\partial P}\right)_S = \left(\frac{\partial V}{\partial S}\right)_P$, $\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial P}{\partial T}\right)_V$, and $\left(\frac{\partial S}{\partial P}\right)_T = -\left(\frac{\partial V}{\partial T}\right)_P$.
    </p>

    <div class="example-box">
      <div class="example-head">Example 3.9 — Entropy Change When Heating &amp; Melting Ice</div>
      <p><span class="example-step-label">Problem:</span> Find $\Delta S$ when $0.50\text{ kg}$ of ice at $0^\circ\text{C}$ ($273\text{ K}$, $L_f = 3.34 \times 10^5\text{ J kg}^{-1}$) melts and warms to $27^\circ\text{C}$ ($300\text{ K}$, $c_w = 4186\text{ J kg}^{-1}\text{ K}^{-1}$).</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        $\Delta S_{\text{melt}} = \frac{mL_f}{T_m} = \frac{0.50(3.34 \times 10^5)}{273} = +611.7\text{ J K}^{-1}$.<br>
        $\Delta S_{\text{warm}} = mc_w\ln\!\left(\frac{300}{273}\right) = 0.50(4186)(0.09431) = +197.4\text{ J K}^{-1}$.<br>
        Total $\Delta S = 611.7 + 197.4 = +809.1\text{ J K}^{-1}$.</p>
    </div>

    <div class="example-box">
      <div class="example-head">Example 3.10 — Irreversible Heat Conduction Universe Entropy Gain</div>
      <p><span class="example-step-label">Problem:</span> $1200\text{ J}$ of heat flows irreversibly along a metal rod from a reservoir at $T_1 = 400\text{ K}$ to a reservoir at $T_2 = 300\text{ K}$. Calculate $\Delta S_{\text{universe}}$.</p>
      <p><span class="example-step-label">Step-by-Step Solution:</span>
        $\Delta S_{\text{universe}} = -\frac{Q}{T_1} + \frac{Q}{T_2} = -\frac{1200}{400} + \frac{1200}{300} = -3.00 + 4.00 = +1.00\text{ J K}^{-1} > 0$.</p>
    </div>

    <div class="quiz-box" data-quiz>
      <div class="quiz-title">Chapter 3 Concept Check</div>
      <div class="quiz-q" data-answer="2" data-explanation="In free expansion into a vacuum, Q = 0, W = 0, and ΔT = 0, yet the process is irreversible so ΔS_gas = nR ln(V₂/V₁) > 0.">
        <div class="quiz-q-prompt">1. An ideal gas undergoes free expansion into an insulated evacuated chamber, doubling its volume. Which statement is true?</div>
        <div class="quiz-options">
          <button type="button" class="quiz-opt">A) Temperature drops and $\Delta S = 0$</button>
          <button type="button" class="quiz-opt">B) Temperature stays constant and $\Delta S = 0$</button>
          <button type="button" class="quiz-opt">C) Temperature stays constant and $\Delta S = nR\ln 2 > 0$</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
      <div class="quiz-q" data-answer="0" data-explanation="For a diatomic gas at moderate temperature, f = 5 (3 translational + 2 rotational), so γ = 1 + 2/5 = 1.40.">
        <div class="quiz-q-prompt">2. What is the adiabatic index $\gamma = C_P/C_V$ of an ideal diatomic gas at room temperature?</div>
        <div class="quiz-options">
          <button type="button" class="quiz-opt">A) $1.40$ ($7/5$)</button>
          <button type="button" class="quiz-opt">B) $1.67$ ($5/3$)</button>
          <button type="button" class="quiz-opt">C) $1.33$ ($4/3$)</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
    </div>

    <details class="book-details">
      <summary>End-of-Chapter 3 Numerical Practice Problems (Click to view &amp; check solutions)</summary>
      <ol>
        <li><strong>Problem 3.1:</strong> $1.0\text{ mol}$ of monoatomic ideal gas expands isothermally at $400\text{ K}$ from $10\text{ L}$ to $30\text{ L}$. Find $W$, $Q$, and $\Delta S$.<br>
          <em>Solution:</em> $W = Q = RT\ln 3 = 8.314(400)(1.0986) = 3654\text{ J}$; $\Delta S = R\ln 3 = +9.13\text{ J K}^{-1}$.</li>
        <li><strong>Problem 3.2:</strong> A reversible heat engine absorbs $600\text{ J}$ at $500\text{ K}$ and rejects $360\text{ J}$ to a cold sink. Find the sink temperature $T_2$ and net work.<br>
          <em>Solution:</em> $T_2 = T_1\left(\frac{Q_2}{Q_1}\right) = 500\left(\frac{360}{600}\right) = 300\text{ K}$; $W = 600 - 360 = 240\text{ J}$.</li>
      </ol>
    </details>
  </section>

  <nav class="chapter-nav" aria-label="Chapter 3 navigation">
    <a href="#ch2">← Prev: Chapter 2 — Waves &amp; Vibrations</a>
    <a href="#ch4">Next: Chapter 4 — Thermal Radiation &amp; Reference →</a>
  </nav>
</article>
`;
