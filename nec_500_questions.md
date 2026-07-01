# NEC Computer Engineering — 500 MCQ Question Bank

> **For Claude Code:** This file is the data source for the MCQ study app. Parse every question into a JS/JSON object. The format below is strict and consistent — use it to build your parser.

## PARSING SCHEMA

Each question is a block. Fields are line-prefixed and always in this order:

```
### Q{globalNumber}
- chapter: {1-10}
- topic: {short sub-topic label}
- question: {the question stem}
- options:
  - A) {option text}
  - B) {option text}
  - C) {option text}
  - D) {option text}
- answer: {A | B | C | D}
- reasoning: {2-4 sentences, plain English, why correct is right and distractors wrong}
- tip: {1-2 sentences, transferable rule/mnemonic/contrast for sibling questions}
```

Rules:
- `answer` is the LETTER of the correct option.
- Exactly 4 options per question, labelled A–D.
- 10 chapters × 50 questions = 500 total. Chapter names below.
- Build the app per the companion Claude Code prompt: Study Mode (tap-to-reveal answer + reasoning + tip), Test Mode (timed, answers hidden until submit), bookmarking, search, dashboard, dark/light, mobile-first, localStorage. Keep this data in `data/questions.js`/`.json`.

## CHAPTER NAMES
1. Basic Electrical & Electronics
2. Digital Logic & Microprocessor
3. Programming Language & Its Applications
4. Computer Organization & Embedded Systems
5. Computer Networks & Network Security
6. Theory of Computation & Computer Graphics
7. Data Structures & Algorithms, DBMS & Operating Systems
8. Software Engineering & OOAD
9. Artificial Intelligence & Neural Networks
10. Project Planning, Design & Implementation

---

# CHAPTER 1 — Basic Electrical & Electronics (50)

### Q1
- chapter: 1
- topic: Kirchhoff's laws
- question: According to Kirchhoff's Current Law (KCL), the algebraic sum of currents at a node is:
- options:
  - A) Infinite
  - B) Zero
  - C) Equal to voltage
  - D) Maximum
- answer: B
- reasoning: KCL states the sum of currents entering a node equals the sum leaving, so the algebraic sum at any node is zero. It is based on conservation of charge.
- tip: KCL = current at a node sums to zero (charge conservation). KVL = voltages around a loop sum to zero (energy conservation).

### Q2
- chapter: 1
- topic: Resistor combinations
- question: The equivalent resistance of two resistors R1 and R2 in parallel is:
- options:
  - A) (R1+R2)/R1R2
  - B) R1R2/(R1+R2)
  - C) R1 + R2
  - D) R1 × R2
- answer: B
- reasoning: For parallel resistors 1/Req = 1/R1 + 1/R2, which simplifies to R1R2/(R1+R2), the "product over sum" rule. Parallel resistance is always less than the smallest resistor.
- tip: Series: add directly. Parallel: product/sum. n equal resistors in parallel = R/n.

### Q3
- chapter: 1
- topic: Network theorems
- question: Superposition theorem is applicable only to:
- options:
  - A) Linear circuits
  - B) Single-source circuits
  - C) Power calculations
  - D) Non-linear circuits
- answer: A
- reasoning: Superposition applies only to linear circuits — the total response equals the sum of responses from each source acting alone. It cannot be used for power, which is non-linear (P=I²R).
- tip: Superposition = linear circuits only, NOT for power. To zero a source: short voltage sources, open current sources.

### Q4
- chapter: 1
- topic: Network theorems
- question: Maximum power is delivered to the load when:
- options:
  - A) RL = infinity
  - B) RL = source resistance (Rth)
  - C) RL = 0
  - D) RL = 2 × Rth
- answer: B
- reasoning: Maximum power transfers when load resistance equals the Thevenin/source resistance, RL = Rth. At this point efficiency is only 50% — half the power is lost in the source.
- tip: Max power transfer: RL = Rth, efficiency = 50%. It maximizes power, not efficiency — used in impedance matching.

### Q5
- chapter: 1
- topic: Transient circuits
- question: In an RC circuit, the time constant τ is given by:
- options:
  - A) R + C
  - B) RC
  - C) C/R
  - D) R/C
- answer: B
- reasoning: The time constant of an RC circuit is τ = RC. After one time constant a charging capacitor reaches about 63.2% of its final voltage; after 5τ it is considered fully charged.
- tip: RC: τ=RC. RL: τ=L/R. After 1τ → 63.2%; after 5τ → effectively steady state.

### Q6
- chapter: 1
- topic: AC fundamentals
- question: The RMS value of a sinusoidal voltage with peak value Vm is:
- options:
  - A) Vm/2
  - B) Vm × √2
  - C) Vm/√2
  - D) Vm
- answer: C
- reasoning: For a pure sine wave the RMS value is Vm/√2 ≈ 0.707·Vm, the equivalent DC value delivering the same average power.
- tip: Sine: RMS=Vm/√2=0.707Vm, Average=0.637Vm, form factor=1.11. Mains "230V" is RMS; peak ≈ 325V.

### Q7
- chapter: 1
- topic: Transformer
- question: A transformer works on the principle of:
- options:
  - A) Electrostatic induction
  - B) Mutual induction
  - C) Self-induction
  - D) Hall effect
- answer: B
- reasoning: A transformer transfers energy between two coils via mutual induction — a changing primary current induces a voltage in the secondary. It works only with AC, not DC.
- tip: Transformer = mutual induction, AC only. Vp/Vs = Np/Ns = Is/Ip. DC produces no changing flux.

### Q8
- chapter: 1
- topic: Semiconductor physics
- question: In a P-N junction diode, the depletion region is formed by:
- options:
  - A) Recombination of electrons and holes near the junction
  - B) Heat
  - C) Free electrons
  - D) External voltage only
- answer: A
- reasoning: At the junction, electrons from the N-side and holes from the P-side recombine, leaving immobile charged ions and creating a depletion region that sets up the barrier potential.
- tip: Depletion region = recombination zone with immobile ions and no free carriers. Forward bias narrows it; reverse bias widens it.

### Q9
- chapter: 1
- topic: BJT
- question: The current gain of a common-emitter BJT amplifier is denoted by:
- options:
  - A) α (alpha)
  - B) γ (gamma)
  - C) β (beta)
  - D) μ (mu)
- answer: C
- reasoning: In common-emitter the current gain is β = Ic/Ib, typically 50–300. Common-base uses α = Ic/Ie (slightly less than 1), and β = α/(1−α).
- tip: CE gain = β = Ic/Ib (large). CB gain = α = Ic/Ie (<1). β = α/(1−α). CE is the most common amplifier.

### Q10
- chapter: 1
- topic: Op-amp
- question: An ideal operational amplifier (op-amp) has:
- options:
  - A) Zero gain
  - B) Finite bandwidth
  - C) Zero input impedance, infinite output impedance
  - D) Infinite input impedance, zero output impedance
- answer: D
- reasoning: An ideal op-amp has infinite input impedance (draws no input current), zero output impedance (perfect voltage source), infinite open-loop gain and infinite bandwidth.
- tip: Ideal op-amp: ∞ input Z, 0 output Z, ∞ gain, ∞ bandwidth. With feedback: no input current, V+ = V− (virtual short).

### Q11
- chapter: 1
- topic: Rectifiers
- question: A rectifier converts:
- options:
  - A) AC to AC
  - B) AC to DC
  - C) DC to DC
  - D) DC to AC
- answer: B
- reasoning: A rectifier converts AC to DC using diodes. An inverter does the reverse (DC to AC).
- tip: Rectifier: AC→DC. Inverter: DC→AC. Bridge rectifier (4 diodes) is most common. A capacitor smooths the ripple.

### Q12
- chapter: 1
- topic: Rectifiers
- question: The maximum theoretical efficiency of a full-wave rectifier is approximately:
- options:
  - A) 50%
  - B) 100%
  - C) 81.2%
  - D) 40.6%
- answer: C
- reasoning: A full-wave rectifier has a maximum efficiency of about 81.2%, double the half-wave rectifier's 40.6%, because it uses both halves of the AC cycle.
- tip: Half-wave ≈ 40.6%, full-wave ≈ 81.2%. Full-wave has lower ripple (0.48 vs 1.21) and higher ripple frequency (2f).

### Q13
- chapter: 1
- topic: Transistor h-parameters
- question: The h-parameter that represents the input impedance of a transistor is:
- options:
  - A) hr
  - B) hi
  - C) hf
  - D) ho
- answer: B
- reasoning: In the hybrid model, hi is the input impedance. hf is forward current gain, ho is output admittance, hr is reverse voltage gain.
- tip: h-params: hi=input impedance, hf=forward gain (≈β in CE), ho=output admittance, hr=reverse voltage gain.

### Q14
- chapter: 1
- topic: Reactive components
- question: A capacitor blocks ____ and allows ____ to pass.
- options:
  - A) Both, neither
  - B) Neither, both
  - C) DC, AC
  - D) AC, DC
- answer: C
- reasoning: A capacitor blocks DC (no steady current flows once charged) but passes AC. Its reactance Xc = 1/(2πfC) decreases as frequency rises.
- tip: Capacitor: blocks DC, passes AC. Inductor: passes DC, blocks AC (opposite). Xc is inversely proportional to frequency.

### Q15
- chapter: 1
- topic: Resistor color code
- question: The 4-band color code for a 1kΩ ±5% resistor is:
- options:
  - A) Brown-Black-Red-Gold
  - B) Brown-Black-Brown-Gold
  - C) Brown-Black-Orange-Gold
  - D) Red-Red-Brown-Silver
- answer: A
- reasoning: Brown(1)-Black(0) gives "10", Red(×100) is the multiplier, Gold = ±5%. So 10 × 100 = 1000Ω = 1kΩ.
- tip: Code: Black0 Brown1 Red2 Orange3 Yellow4 Green5 Blue6 Violet7 Grey8 White9. Gold=×0.1/±5%, Silver=×0.01/±10%.

### Q16
- chapter: 1
- topic: Zener diode
- question: Zener breakdown occurs in diodes that are:
- options:
  - A) Made of germanium only
  - B) Lightly doped
  - C) Undoped
  - D) Heavily doped
- answer: D
- reasoning: Zener breakdown occurs in heavily doped diodes where the thin depletion region allows tunneling at low reverse voltage (below ~5V). Avalanche breakdown dominates in lightly doped diodes at higher voltages.
- tip: Zener breakdown: heavily doped, thin region, <5V, tunneling. Avalanche: lightly doped, >5V, impact ionization.

### Q17
- chapter: 1
- topic: Power
- question: The power dissipated in a resistor carrying current I is:
- options:
  - A) I²R
  - B) IR²
  - C) I/R
  - D) I × R
- answer: A
- reasoning: Power dissipated in a resistor is P = I²R (equivalently V²/R or VI). It is always positive — resistors convert electrical energy to heat.
- tip: Power: P=I²R=V²/R=VI (all equivalent via Ohm's law). Resistor power is always dissipated as heat.

### Q18
- chapter: 1
- topic: Magnetism units
- question: The unit of magnetic flux is:
- options:
  - A) Weber
  - B) Gauss
  - C) Tesla
  - D) Henry
- answer: A
- reasoning: Magnetic flux is measured in Weber (Wb). Flux density B is measured in Tesla (1 T = 1 Wb/m²). Inductance is in Henry.
- tip: Weber=flux, Tesla=flux density (Wb/m²), Henry=inductance. Faraday's law: EMF = −dΦ/dt.

### Q19
- chapter: 1
- topic: Measurement
- question: A Wheatstone bridge is used to measure:
- options:
  - A) Power
  - B) Frequency
  - C) Unknown resistance
  - D) Current
- answer: C
- reasoning: A Wheatstone bridge measures an unknown resistance by balancing two legs of the bridge. At balance (galvanometer reads zero), R1/R2 = R3/Rx.
- tip: Wheatstone bridge = unknown resistance; at balance Rx = R3 × R2/R1. Maxwell bridge = inductance, Schering = capacitance.

### Q20
- chapter: 1
- topic: Resonance
- question: In a series resonant circuit, the quality factor Q is high when:
- options:
  - A) Resistance is high
  - B) Resistance is low
  - C) Capacitance is zero
  - D) Inductance is zero
- answer: B
- reasoning: In a series RLC circuit Q = (1/R)√(L/C), so lower resistance gives higher Q — a sharper, more selective resonance with narrower bandwidth.
- tip: Series RLC: Q=(1/R)√(L/C), low R → high Q → sharp resonance, narrow bandwidth (BW=f₀/Q). Used in radio tuning.

### Q21
- chapter: 1
- topic: Basic quantities
- question: The SI unit of electric charge is:
- options:
  - A) Ampere
  - B) Volt
  - C) Watt
  - D) Coulomb
- answer: D
- reasoning: Charge Q = I × t (ampere-seconds), measured in coulombs. One coulomb is the charge of about 6.24×10¹⁸ electrons.
- tip: Ampere=current, Coulomb=charge, Volt=potential, Watt=power. Q = It links charge and current.

### Q22
- chapter: 1
- topic: Resistor combinations
- question: Two 6Ω resistors in parallel give an equivalent resistance of:
- options:
  - A) 12Ω
  - B) 2Ω
  - C) 3Ω
  - D) 6Ω
- answer: C
- reasoning: Two equal resistors in parallel give Req = R/2 = 6/2 = 3Ω.
- tip: n equal resistors in parallel = R/n. Parallel resistance is always less than the smallest resistor.

### Q23
- chapter: 1
- topic: Conductance
- question: Conductance is measured in:
- options:
  - A) Siemens
  - B) Farad
  - C) Henry
  - D) Ohm
- answer: A
- reasoning: Conductance G = 1/R; its unit is the siemens (S), formerly called the "mho".
- tip: Ohm=resistance, Siemens=conductance, Henry=inductance, Farad=capacitance.

### Q24
- chapter: 1
- topic: Series circuits
- question: In a series circuit, the quantity that remains the same through all elements is:
- options:
  - A) Power
  - B) Resistance
  - C) Voltage
  - D) Current
- answer: D
- reasoning: Series elements share one path, so the same current flows through each; the voltage divides among them.
- tip: Series = same current, voltage divides. Parallel = same voltage, current divides.

### Q25
- chapter: 1
- topic: AC quantities
- question: The reciprocal of reactance is called:
- options:
  - A) Conductance
  - B) Resistance
  - C) Susceptance
  - D) Impedance
- answer: C
- reasoning: Susceptance (B) = 1/X is the imaginary part of admittance. Conductance (G) = 1/R is the real part.
- tip: Admittance Y = G + jB (reciprocal of impedance Z = R + jX). Susceptance pairs with reactance.

### Q26
- chapter: 1
- topic: Material properties
- question: A material with a negative temperature coefficient of resistance is:
- options:
  - A) Semiconductor
  - B) Silver
  - C) Copper
  - D) Aluminum
- answer: A
- reasoning: In semiconductors resistance falls as temperature rises (more charge carriers are freed). Metals have positive temperature coefficients.
- tip: Metals: resistance ↑ with temperature. Semiconductors: resistance ↓ (negative coefficient). Used in thermistors.

### Q27
- chapter: 1
- topic: Power factor
- question: The power factor of a circuit in which current leads voltage is:
- options:
  - A) Zero
  - B) Unity
  - C) Leading
  - D) Lagging
- answer: C
- reasoning: A capacitive circuit makes current lead voltage, giving a leading power factor. An inductive circuit gives a lagging power factor.
- tip: Capacitive = leading PF (current leads). Inductive = lagging PF. Resistive = unity PF.

### Q28
- chapter: 1
- topic: Three-phase systems
- question: In a balanced 3-phase star (Y) system, the line voltage is ____ times the phase voltage.
- options:
  - A) √2
  - B) 3
  - C) 1
  - D) √3
- answer: D
- reasoning: In a star connection V_line = √3 × V_phase while I_line = I_phase.
- tip: Star: V_line=√3·V_phase, I_line=I_phase. Delta: I_line=√3·I_phase, V_line=V_phase (opposite relationship).

### Q29
- chapter: 1
- topic: Semiconductor physics
- question: The forbidden energy gap of silicon at room temperature is approximately:
- options:
  - A) 5 eV
  - B) 0.7 eV
  - C) 0.3 eV
  - D) 1.1 eV
- answer: D
- reasoning: Silicon's band gap is about 1.1 eV; germanium's is about 0.67 eV; insulators have very large gaps (>5 eV).
- tip: Si band gap ≈1.1 eV, Ge ≈0.67 eV. Don't confuse band gap with the 0.7V/0.3V turn-on (barrier) voltages.

### Q30
- chapter: 1
- topic: Semiconductor doping
- question: In an N-type semiconductor, the majority carriers are:
- options:
  - A) Holes
  - B) Electrons
  - C) Protons
  - D) Ions
- answer: B
- reasoning: N-type material is doped with pentavalent (donor) atoms, producing excess free electrons as majority carriers.
- tip: N-type: electrons majority (donor doping). P-type: holes majority (acceptor doping). "N" = negative carriers.

### Q31
- chapter: 1
- topic: Diode operation
- question: A diode in reverse bias ideally acts as:
- options:
  - A) Resistor
  - B) Closed switch
  - C) Capacitor
  - D) Open switch
- answer: D
- reasoning: Reverse bias widens the depletion region and blocks current, so an ideal diode behaves like an open switch. Forward bias makes it a closed switch.
- tip: Forward bias = ON (closed switch). Reverse bias = OFF (open switch). A diode is a one-way valve for current.

### Q32
- chapter: 1
- topic: BJT symbol
- question: The arrow in a BJT symbol is placed on the:
- options:
  - A) Base
  - B) Substrate
  - C) Emitter
  - D) Collector
- answer: C
- reasoning: The arrow is on the emitter and shows the direction of conventional current (NPN points outward, PNP points inward).
- tip: Arrow on emitter: NPN points out, PNP points in. It identifies the transistor type from the symbol.

### Q33
- chapter: 1
- topic: BJT biasing
- question: For a transistor in the active region, the base-emitter junction is ____ and the base-collector junction is ____.
- options:
  - A) Reverse, reverse
  - B) Forward, reverse
  - C) Reverse, forward
  - D) Forward, forward
- answer: B
- reasoning: In the active (amplifying) region the base-emitter junction is forward biased and the base-collector junction is reverse biased.
- tip: Active: BE forward, BC reverse (amplifier). Saturation: both forward (ON switch). Cutoff: both reverse (OFF switch).

### Q34
- chapter: 1
- topic: Transistor parameters
- question: The relationship between α and β of a transistor is:
- options:
  - A) β = 1−α
  - B) β = 1/α
  - C) β = α/(1−α)
  - D) β = α+1
- answer: C
- reasoning: β = α/(1−α), and equivalently α = β/(β+1). Since α is close to 0.99, β becomes large (around 100).
- tip: β = α/(1−α). With α ≈ 0.98–0.99, β ≈ 50–300.

### Q35
- chapter: 1
- topic: Ideal sources
- question: An ideal voltage source has an internal resistance of:
- options:
  - A) Zero
  - B) 1Ω
  - C) Infinite
  - D) Equal to the load
- answer: A
- reasoning: An ideal voltage source has zero internal resistance, holding voltage constant. An ideal current source has infinite internal resistance.
- tip: Ideal voltage source: 0 internal R. Ideal current source: ∞ internal R. Real sources have finite values.

### Q36
- chapter: 1
- topic: Oscillators
- question: The frequency of oscillation of an LC oscillator is given by:
- options:
  - A) 1/(2π√LC)
  - B) 2π√LC
  - C) RC
  - D) 1/(2πRC)
- answer: A
- reasoning: An LC tank resonates at f = 1/(2π√LC). RC oscillators use relations of the form 1/(2πRC).
- tip: LC oscillator: f = 1/(2π√LC). Higher L or C → lower frequency. Same formula as RLC resonance.

### Q37
- chapter: 1
- topic: Oscillators
- question: Crystal oscillators are preferred because of their:
- options:
  - A) High frequency stability
  - B) Low cost
  - C) Wide tuning range
  - D) Large size
- answer: A
- reasoning: Quartz crystals have a very high Q and an extremely stable resonant frequency, so crystal oscillators are used in clocks and CPUs.
- tip: Crystal oscillator = excellent frequency stability (high Q). Trade-off: it operates at a fixed frequency.

### Q38
- chapter: 1
- topic: Op-amp configurations
- question: An op-amp in the inverting configuration has a voltage gain of:
- options:
  - A) 1 + Rf/Rin
  - B) Rf/Rin
  - C) −Rf/Rin
  - D) Rin/Rf
- answer: C
- reasoning: The inverting amplifier gain is −Rf/Rin; the minus sign indicates a 180° phase inversion. The non-inverting amplifier gain is 1 + Rf/Rin.
- tip: Inverting: gain = −Rf/Rin. Non-inverting: gain = 1 + Rf/Rin. Voltage follower: gain = 1 (buffer).

### Q39
- chapter: 1
- topic: Op-amp rules
- question: The two golden rules for an ideal op-amp with negative feedback are: no current into the inputs, and:
- options:
  - A) V+ = V− (virtual short)
  - B) Output is zero
  - C) Inputs are grounded
  - D) Gain is zero
- answer: A
- reasoning: With negative feedback the op-amp drives its two inputs to the same voltage (virtual short), and no current flows into the high-impedance inputs.
- tip: Op-amp golden rules: (1) no input current, (2) V+ = V− (virtual short). These solve almost any op-amp circuit.

### Q40
- chapter: 1
- topic: Amplifier classes
- question: Class C amplifiers achieve high efficiency but suffer from:
- options:
  - A) No output
  - B) High distortion
  - C) Large size
  - D) Low gain
- answer: B
- reasoning: A Class C amplifier conducts for less than 180° of the cycle, giving very high efficiency (>90%) but heavy distortion, so it is used in RF tuned amplifiers.
- tip: Efficiency vs distortion trade-off: Class A (low/low) → Class C (high/high). Class C is for RF applications only.

### Q41
- chapter: 1
- topic: Kirchhoff's laws
- question: Kirchhoff's Voltage Law (KVL) is based on the conservation of:
- options:
  - A) Momentum
  - B) Energy
  - C) Charge
  - D) Mass
- answer: B
- reasoning: KVL (the sum of voltages around a loop equals zero) reflects conservation of energy. KCL reflects conservation of charge.
- tip: KVL = energy conservation (loop voltages sum to 0). KCL = charge conservation (node currents sum to 0).

### Q42
- chapter: 1
- topic: Transient circuits
- question: The time constant of an RL circuit is:
- options:
  - A) R/L
  - B) L/R
  - C) RC
  - D) LR
- answer: B
- reasoning: The RL time constant is τ = L/R, while the RC time constant is τ = RC. A larger time constant means a slower response.
- tip: RL: τ = L/R. RC: τ = RC. After 1τ → ~63% change; after 5τ → steady state.

### Q43
- chapter: 1
- topic: AC conductor effects
- question: The skin effect in AC conductors causes current to flow:
- options:
  - A) In reverse
  - B) Near the surface
  - C) Uniformly
  - D) At the center
- answer: B
- reasoning: At high frequency the current concentrates near the conductor's surface (skin effect), which increases the effective resistance.
- tip: Skin effect: AC current crowds to the surface at high frequency → higher effective resistance. It worsens at higher frequencies.

### Q44
- chapter: 1
- topic: Rectifiers
- question: A full-wave bridge rectifier uses how many diodes?
- options:
  - A) 6
  - B) 1
  - C) 4
  - D) 2
- answer: C
- reasoning: A bridge rectifier uses four diodes and needs no center-tapped transformer, unlike the two-diode center-tap full-wave rectifier.
- tip: Half-wave: 1 diode. Center-tap full-wave: 2 diodes. Bridge full-wave: 4 diodes (no center tap needed).

### Q45
- chapter: 1
- topic: Rectifiers
- question: The ripple factor of a good rectifier should be:
- options:
  - A) Low
  - B) High
  - C) Infinite
  - D) Exactly 1
- answer: A
- reasoning: A lower ripple factor means smoother DC output. Half-wave is about 1.21 and full-wave about 0.48; filters reduce it further.
- tip: Ripple factor = AC component / DC component. Lower is better. A capacitor filter reduces ripple.

### Q46
- chapter: 1
- topic: Zener diode
- question: The dynamic resistance of a Zener diode in breakdown is ideally:
- options:
  - A) Very high
  - B) Infinite
  - C) Negative
  - D) Very low
- answer: D
- reasoning: A small (ideally zero) Zener dynamic resistance keeps the voltage nearly constant despite changing current, which makes the Zener a good voltage regulator.
- tip: Zener: low dynamic resistance → constant voltage in breakdown → voltage regulation. Ideal Zener = 0 dynamic R.

### Q47
- chapter: 1
- topic: MOSFET
- question: A MOSFET is a ____ controlled device.
- options:
  - A) Charge
  - B) Voltage
  - C) Power
  - D) Current
- answer: B
- reasoning: A MOSFET is voltage-controlled — the gate voltage controls the drain current and the gate draws almost no current. A BJT is current-controlled.
- tip: MOSFET = voltage-controlled (high input impedance). BJT = current-controlled. This is the key difference between them.

### Q48
- chapter: 1
- topic: Network theorems
- question: At maximum power transfer (RL = Rs), the efficiency is:
- options:
  - A) 75%
  - B) 50%
  - C) 100%
  - D) 25%
- answer: B
- reasoning: When the load equals the source resistance, half the power is dissipated in the source, giving 50% efficiency.
- tip: Max power transfer: 50% efficiency. Power systems prioritize efficiency, so they deliberately do NOT match impedances.

### Q49
- chapter: 1
- topic: Power conversion
- question: Which device converts DC to AC?
- options:
  - A) Filter
  - B) Rectifier
  - C) Inverter
  - D) Transformer
- answer: C
- reasoning: An inverter converts DC to AC. A rectifier does the reverse (AC to DC), and a transformer changes AC voltage levels.
- tip: Inverter: DC→AC. Rectifier: AC→DC. Transformer: AC↔AC (voltage change). Converter: DC→DC.

### Q50
- chapter: 1
- topic: Op-amp parameters
- question: The slew rate of an op-amp is measured in:
- options:
  - A) V/µs
  - B) A/s
  - C) Hz
  - D) V/s
- answer: A
- reasoning: Slew rate is the maximum rate of change of output voltage, typically expressed in volts per microsecond, and it limits large-signal high-frequency performance.
- tip: Slew rate (V/µs) = how fast the output can change. A low slew rate distorts fast or large signals; higher is better.

---

# CHAPTER 2 — Digital Logic & Microprocessor (50)

### Q51
- chapter: 2
- topic: Number systems
- question: The decimal equivalent of binary 1101 is:
- options:
  - A) 15
  - B) 13
  - C) 14
  - D) 11
- answer: B
- reasoning: 1101 = 1×8 + 1×4 + 0×2 + 1×1 = 13. Each bit has a positional weight of 2^position from the right.
- tip: Binary→decimal: multiply each bit by 1,2,4,8,16... and sum. 1101 = 8+4+1 = 13.

### Q52
- chapter: 2
- topic: Number systems
- question: The hexadecimal equivalent of binary 11111111 is:
- options:
  - A) EE
  - B) FA
  - C) F0
  - D) FF
- answer: D
- reasoning: Grouping into nibbles, 1111 = F and 1111 = F, so the value is FF = 255 = the maximum byte value.
- tip: 1 hex digit = 4 bits (a nibble). FF = 255 = max byte. Group bits in 4s for hex, in 3s for octal.

### Q53
- chapter: 2
- topic: Arithmetic circuits
- question: A half adder has how many outputs?
- options:
  - A) 1
  - B) 4
  - C) 3
  - D) 2
- answer: D
- reasoning: A half adder produces two outputs — Sum (A XOR B) and Carry (A AND B) — but cannot handle a carry-in.
- tip: Half adder: 2 inputs, 2 outputs, no carry-in. Full adder: 3 inputs, 2 outputs. Full adder = two half adders + OR gate.

### Q54
- chapter: 2
- topic: Decoders
- question: The output of a 3-to-8 line decoder has how many active outputs at a time?
- options:
  - A) 1
  - B) 8
  - C) 0
  - D) 3
- answer: A
- reasoning: A decoder activates exactly one output line for each input combination, so a 3-to-8 decoder has one of its eight outputs active at a time.
- tip: Decoder: n inputs → 2ⁿ outputs, exactly ONE active. An encoder does the reverse (2ⁿ inputs → n outputs).

### Q55
- chapter: 2
- topic: Boolean algebra
- question: In Boolean algebra, A + A·B simplifies to:
- options:
  - A) A + B
  - B) A
  - C) A·B
  - D) B
- answer: B
- reasoning: By the absorption law, A + A·B = A(1 + B) = A·1 = A.
- tip: Absorption: A + AB = A. Redundancy: A + A'B = A + B. Also A + A' = 1, A·A' = 0.

### Q56
- chapter: 2
- topic: Demultiplexers
- question: How many select lines does a 1-to-8 demultiplexer need?
- options:
  - A) 2
  - B) 8
  - C) 3
  - D) 4
- answer: C
- reasoning: To route the input to one of 8 outputs, the demultiplexer needs log₂(8) = 3 select lines (2³ = 8 combinations).
- tip: DEMUX with 2ⁿ outputs needs n select lines (mirror of a MUX). 8 outputs → 3, 16 → 4.

### Q57
- chapter: 2
- topic: Flip-flops
- question: A J-K flip-flop with J=1 and K=1 will:
- options:
  - A) Set (Q=1)
  - B) Reset (Q=0)
  - C) Toggle
  - D) Hold
- answer: C
- reasoning: When both J and K are 1, the JK flip-flop toggles (Q flips to its complement) on each clock pulse. J=1,K=0 sets; J=0,K=1 resets; J=0,K=0 holds.
- tip: JK: 00 hold, 01 reset, 10 set, 11 toggle. The toggle mode makes JK useful for counters.

### Q58
- chapter: 2
- topic: Counters
- question: The number of flip-flops needed for a MOD-16 counter is:
- options:
  - A) 4
  - B) 5
  - C) 16
  - D) 3
- answer: A
- reasoning: A MOD-16 counter counts 0–15, requiring 2ⁿ ≥ 16, so 2⁴ = 16 means exactly 4 flip-flops.
- tip: Flip-flops = ⌈log₂(MOD)⌉. MOD-16 → 4. A 4-bit binary counter is naturally MOD-16.

### Q59
- chapter: 2
- topic: 8085 registers
- question: In the 8085, the accumulator is a:
- options:
  - A) Memory location
  - B) Flag register
  - C) 8-bit register
  - D) 16-bit register
- answer: C
- reasoning: The accumulator (register A) is an 8-bit register central to ALU operations; the 8085 is an 8-bit processor.
- tip: 8085 accumulator (A) = 8-bit. Most ALU results go to A. The HL pair is often used for memory addressing.

### Q60
- chapter: 2
- topic: 8085 flags
- question: Which 8085 flag is set when an arithmetic result is zero?
- options:
  - A) Parity flag
  - B) Carry flag
  - C) Sign flag
  - D) Zero flag
- answer: D
- reasoning: The Zero flag (Z) is set to 1 when a result is zero and is used with conditional jumps such as JZ and JNZ.
- tip: 8085 flags: Sign, Zero, Auxiliary Carry, Parity, Carry (5 total). The Z flag drives JZ/JNZ branching.

### Q61
- chapter: 2
- topic: Addressing modes
- question: The instruction MVI A, 05H in the 8085 uses which addressing mode?
- options:
  - A) Register
  - B) Immediate
  - C) Indirect
  - D) Direct
- answer: B
- reasoning: MVI (Move Immediate) loads a constant value that is part of the instruction itself, which is immediate addressing.
- tip: Immediate: data in the instruction (MVI). Direct: LDA addr. Indirect: MOV A,M (via HL). An "I" often signals immediate.

### Q62
- chapter: 2
- topic: Counters
- question: A ring counter with 4 flip-flops produces how many distinct states?
- options:
  - A) 16
  - B) 15
  - C) 4
  - D) 8
- answer: C
- reasoning: A ring counter circulates a single 1 through its n flip-flops, giving exactly n distinct states, so 4 flip-flops give 4 states.
- tip: Ring counter: n states. Johnson (twisted ring): 2n states. Binary counter: 2ⁿ states.

### Q63
- chapter: 2
- topic: Number representation
- question: 2's complement is preferred over 1's complement because it:
- options:
  - A) Has only one representation for zero
  - B) Avoids carry
  - C) Uses fewer bits
  - D) Is faster to write
- answer: A
- reasoning: 1's complement has two representations of zero (+0 and −0), which complicates arithmetic, while 2's complement has a single zero and simpler hardware.
- tip: 2's complement: single zero, subtraction by adding the complement, no end-around carry. It is the standard for signed integers.

### Q64
- chapter: 2
- topic: Multiplexers
- question: A multiplexer is also known as a:
- options:
  - A) Data distributor
  - B) Data selector
  - C) Counter
  - D) Decoder
- answer: B
- reasoning: A multiplexer selects one of several inputs and routes it to a single output, so it is a "data selector". A demultiplexer is the "data distributor".
- tip: MUX = data selector (many→one). DEMUX = data distributor (one→many). A MUX can implement any Boolean function.

### Q65
- chapter: 2
- topic: Codes
- question: The Gray code for decimal 3 (binary 011) is:
- options:
  - A) 110
  - B) 010
  - C) 001
  - D) 011
- answer: B
- reasoning: To convert binary 011 to Gray, keep the MSB (0), then XOR each adjacent pair: 0⊕1=1 and 1⊕1=0, giving 010.
- tip: Binary→Gray: keep MSB, then XOR adjacent bits. Gray code changes only one bit per step (used in rotary encoders).

### Q66
- chapter: 2
- topic: Circuit types
- question: Which of the following is a sequential circuit?
- options:
  - A) Counter
  - B) Decoder
  - C) Multiplexer
  - D) Half adder
- answer: A
- reasoning: A counter has memory (flip-flops), so its output depends on both inputs and the stored state — that makes it sequential. MUX, decoder and adder are combinational.
- tip: Combinational (no memory): MUX, decoder, adder. Sequential (has memory/clock): flip-flops, counters, registers.

### Q67
- chapter: 2
- topic: 8085 registers
- question: In the 8085, the program counter (PC) holds:
- options:
  - A) The address of the next instruction
  - B) The result of the ALU
  - C) The current instruction
  - D) Stack data
- answer: A
- reasoning: The 16-bit program counter holds the memory address of the next instruction to be fetched and auto-increments after each fetch.
- tip: PC = address of the next instruction (16-bit). SP = top of stack. The IR holds the current instruction.

### Q68
- chapter: 2
- topic: Logic gates
- question: The minimum number of NAND gates required to implement an XOR gate is:
- options:
  - A) 5
  - B) 3
  - C) 4
  - D) 2
- answer: C
- reasoning: An XOR gate requires a minimum of four NAND gates in the standard construction.
- tip: NAND gate counts: NOT=1, AND=2, OR=3, XOR=4, XNOR=5. NAND is a universal gate.

### Q69
- chapter: 2
- topic: Latches vs flip-flops
- question: A latch differs from a flip-flop because a latch is:
- options:
  - A) Edge-triggered
  - B) Faster
  - C) Level-triggered
  - D) Asynchronous only
- answer: C
- reasoning: A latch is level-triggered (it responds while the enable is at a given level), whereas a flip-flop is edge-triggered (it changes only at a clock edge).
- tip: Latch = level-triggered (transparent while enabled). Flip-flop = edge-triggered. A flip-flop is often two latches (master-slave).

### Q70
- chapter: 2
- topic: Codes
- question: The BCD code for decimal 9 is:
- options:
  - A) 1010
  - B) 1001
  - C) 1011
  - D) 1111
- answer: B
- reasoning: BCD represents each decimal digit with its 4-bit binary equivalent, so 9 = 1001. Valid BCD uses only 0000–1001.
- tip: BCD: each digit → 4 bits, valid 0000–1001. 25 in BCD = 0010 0101 (not binary 11001).

### Q71
- chapter: 2
- topic: Number systems
- question: The number of bits in a byte is:
- options:
  - A) 16
  - B) 8
  - C) 32
  - D) 4
- answer: B
- reasoning: One byte equals 8 bits. A 4-bit group is called a nibble.
- tip: Nibble = 4 bits, byte = 8 bits, word = commonly 16/32/64 bits (architecture-dependent).

### Q72
- chapter: 2
- topic: Number systems
- question: The octal equivalent of binary 110101 is:
- options:
  - A) 55
  - B) 45
  - C) 65
  - D) 35
- answer: C
- reasoning: Grouping in 3s from the right, 110|101 = 6|5, so the octal value is 65.
- tip: Binary→octal: group bits in 3s (each octal digit = 3 bits). 110 = 6, 101 = 5.

### Q73
- chapter: 2
- topic: Boolean algebra
- question: In Boolean algebra, A·A equals:
- options:
  - A) A
  - B) A'
  - C) 0
  - D) 1
- answer: A
- reasoning: By the idempotent law, A·A = A (and A + A = A). This differs from A·A', which equals 0.
- tip: Idempotent: A·A = A, A + A = A. Complement: A·A' = 0, A + A' = 1.

### Q74
- chapter: 2
- topic: Boolean algebra
- question: According to De Morgan's theorem, (A·B)' equals:
- options:
  - A) A+B
  - B) A'·B'
  - C) A·B
  - D) A'+B'
- answer: D
- reasoning: De Morgan's theorem gives (A·B)' = A'+B' and (A+B)' = A'·B' — "break the bar and change the operator".
- tip: De Morgan: (AB)' = A'+B', (A+B)' = A'B'. Break the line, swap AND↔OR.

### Q75
- chapter: 2
- topic: Minimization
- question: A Karnaugh map (K-map) is used to:
- options:
  - A) Generate a clock
  - B) Increase gates
  - C) Simplify Boolean expressions
  - D) Store data
- answer: C
- reasoning: A K-map groups adjacent 1s to minimize a Boolean expression, reducing the number of gates needed.
- tip: K-map: graphical Boolean minimization. Group 1s in powers of 2; larger groups give simpler terms.

### Q76
- chapter: 2
- topic: Logic gates
- question: The minimum number of 2-input NAND gates to implement an AND gate is:
- options:
  - A) 3
  - B) 4
  - C) 2
  - D) 1
- answer: C
- reasoning: AND = NAND followed by NOT (a NAND with tied inputs), so two NAND gates are required.
- tip: NAND→NOT = 1, AND = 2, OR = 3, XOR = 4. NAND is universal.

### Q77
- chapter: 2
- topic: Decoders
- question: A decoder with n input lines has at most how many output lines?
- options:
  - A) 2n
  - B) n²
  - C) 2ⁿ
  - D) n
- answer: C
- reasoning: An n-to-2ⁿ decoder activates one of 2ⁿ outputs for each input combination.
- tip: Decoder: n inputs → 2ⁿ outputs. Encoder is the reverse: 2ⁿ inputs → n outputs.

### Q78
- chapter: 2
- topic: Multiplexers
- question: A multiplexer can be used to implement:
- options:
  - A) Only AND
  - B) Any Boolean function
  - C) Only NOT
  - D) Only OR
- answer: B
- reasoning: A MUX is functionally complete — with the select lines as variables and the data inputs set to 0 or 1, it can realize any truth table.
- tip: A MUX implements any Boolean function. A 2ⁿ:1 MUX handles n variables.

### Q79
- chapter: 2
- topic: Flip-flop timing
- question: The race-around condition occurs in:
- options:
  - A) An SR latch
  - B) A D flip-flop
  - C) A level-triggered JK flip-flop
  - D) A decoder
- answer: C
- reasoning: With J=K=1 and a wide clock pulse, a level-triggered JK flip-flop toggles repeatedly (race-around). It is fixed by edge triggering or a master-slave design.
- tip: Race-around: JK with J=K=1, level-triggered, long clock. Fix: master-slave or edge-triggered flip-flop.

### Q80
- chapter: 2
- topic: Flip-flops
- question: A D flip-flop is also called a:
- options:
  - A) Reset flip-flop
  - B) Toggle flip-flop
  - C) Universal flip-flop
  - D) Delay flip-flop
- answer: D
- reasoning: The D (Delay) flip-flop delays the input D by one clock cycle to the output Q.
- tip: D = Delay (Q follows D after a clock edge). T = Toggle. JK = universal. D flip-flops build registers.

### Q81
- chapter: 2
- topic: Registers
- question: A shift register is used for:
- options:
  - A) Clock generation
  - B) Arithmetic only
  - C) Memory addressing
  - D) Serial-to-parallel data conversion
- answer: D
- reasoning: A shift register converts between serial and parallel data and performs bit shifting.
- tip: Shift register: serial↔parallel conversion, shifting, delay lines. Types: SISO, SIPO, PISO, PIPO.

### Q82
- chapter: 2
- topic: Counters
- question: A modulus-8 counter has how many states?
- options:
  - A) 3
  - B) 8
  - C) 4
  - D) 16
- answer: B
- reasoning: A MOD-8 counter counts 0–7, which is 8 states, requiring 3 flip-flops (2³ = 8).
- tip: MOD-N counter: N states, ⌈log₂N⌉ flip-flops. MOD-8 → 8 states, 3 flip-flops.

### Q83
- chapter: 2
- topic: Counters
- question: Ripple counters are also called:
- options:
  - A) Synchronous counters
  - B) Decade counters
  - C) Asynchronous counters
  - D) Ring counters
- answer: C
- reasoning: In a ripple (asynchronous) counter, each flip-flop is clocked by the previous one, so the count "ripples" through with cumulative propagation delay.
- tip: Ripple = asynchronous (chained clocks, has propagation delay). Synchronous = shared clock (faster).

### Q84
- chapter: 2
- topic: 8085 registers
- question: The 8085 has how many general-purpose 8-bit registers?
- options:
  - A) 8
  - B) 16
  - C) 4
  - D) 6
- answer: D
- reasoning: The 8085 has six general-purpose 8-bit registers — B, C, D, E, H, L — which pair up as BC, DE and HL for 16-bit use.
- tip: 8085 general registers: B, C, D, E, H, L (6). Plus A and flags. Pairs: BC, DE, HL.

### Q85
- chapter: 2
- topic: 8085 signals
- question: The ALE signal in the 8085 is used to:
- options:
  - A) Halt the CPU
  - B) Reset the CPU
  - C) Enable interrupts
  - D) Latch the lower address from the multiplexed bus
- answer: D
- reasoning: AD0–AD7 carry both address and data, so ALE (Address Latch Enable) latches the lower address byte at the start of a machine cycle.
- tip: ALE demultiplexes AD0–AD7. ALE high → latch the address. It needs an external latch such as the 74LS373.

### Q86
- chapter: 2
- topic: 8085 instructions
- question: The instruction HLT in the 8085 does what?
- options:
  - A) Halts the processor
  - B) Adds
  - C) Jumps
  - D) Loads the accumulator
- answer: A
- reasoning: HLT stops execution until a reset or interrupt occurs. NOP, by contrast, does nothing but advance the program counter.
- tip: HLT = halt (stops the CPU). NOP = no operation. RST = software interrupt/restart.

### Q87
- chapter: 2
- topic: 8085 timing
- question: How many T-states does the 8085 opcode fetch machine cycle take?
- options:
  - A) 3
  - B) 2
  - C) 4
  - D) 6
- answer: C
- reasoning: The opcode fetch machine cycle takes 4 T-states (some instructions extend it to 6).
- tip: A T-state = one clock period. A machine cycle = a group of T-states (opcode fetch = 4T). An instruction cycle = all its machine cycles.

### Q88
- chapter: 2
- topic: 8085 registers
- question: Which of the following is a 16-bit register in the 8085?
- options:
  - A) Stack Pointer
  - B) B register
  - C) Flag register
  - D) Accumulator
- answer: A
- reasoning: The Stack Pointer and Program Counter are 16-bit registers; A, B, C and the others are 8-bit.
- tip: 8085 16-bit registers: PC and SP. All others (A, B, C, D, E, H, L, flags) are 8-bit.

### Q89
- chapter: 2
- topic: 8085 flags
- question: In the 8085, the auxiliary carry flag is used in:
- options:
  - A) I/O
  - B) Interrupts
  - C) 16-bit operations
  - D) BCD arithmetic
- answer: D
- reasoning: The auxiliary carry (AC) flag indicates a carry from bit 3 to bit 4 and is used by the DAA instruction for BCD correction.
- tip: AC flag → carry from bit 3 to 4 → BCD arithmetic (DAA). It cannot be tested directly by conditional jumps.

### Q90
- chapter: 2
- topic: I/O organization
- question: Memory-mapped I/O treats I/O ports as:
- options:
  - A) Interrupts
  - B) A separate I/O space
  - C) Registers only
  - D) Part of the memory space
- answer: D
- reasoning: In memory-mapped I/O, device registers share the memory address space and are accessed with normal memory instructions, unlike isolated I/O which uses a separate space and IN/OUT instructions.
- tip: Memory-mapped I/O: shares memory space, normal instructions. Isolated/port-mapped I/O: separate space, special IN/OUT.

### Q91
- chapter: 2
- topic: Peripheral interfaces
- question: The 8255 PPI has how many 8-bit ports?
- options:
  - A) 4
  - B) 1
  - C) 3
  - D) 2
- answer: C
- reasoning: The 8255 Programmable Peripheral Interface has three 8-bit ports — A, B and C — and port C can split into two 4-bit halves.
- tip: 8255 PPI: 3 ports (A, B, C). Port C splits into nibbles. Modes 0, 1 and 2 configure its behavior.

### Q92
- chapter: 2
- topic: Serial transmission
- question: Synchronous data transmission means data is sent:
- options:
  - A) One bit per second
  - B) Randomly
  - C) In continuous blocks with a shared clock
  - D) With start/stop bits per character
- answer: C
- reasoning: Synchronous transmission sends framed blocks synchronized by a shared clock, whereas asynchronous transmission frames each character with start and stop bits.
- tip: Synchronous: clocked blocks, faster, less overhead. Asynchronous: start/stop bits per character, simpler, slower.

### Q93
- chapter: 2
- topic: DMA
- question: DMA improves performance by:
- options:
  - A) Reducing memory
  - B) Transferring data without CPU involvement
  - C) Increasing clock speed
  - D) Adding registers
- answer: B
- reasoning: DMA lets peripherals move data to and from memory directly without the CPU handling each byte, freeing the CPU for other work.
- tip: DMA: device↔memory transfer bypassing the CPU. The CPU receives HOLD and replies HLDA, then DMA takes the bus.

### Q94
- chapter: 2
- topic: Interrupts
- question: An interrupt generated by executing an instruction is called a:
- options:
  - A) Hardware interrupt
  - B) Maskable interrupt
  - C) External interrupt
  - D) Software interrupt
- answer: D
- reasoning: A software interrupt (such as RST n in the 8085) is triggered by an instruction rather than an external signal.
- tip: Software interrupt: from an instruction (RST n). Hardware interrupt: from an external signal (INTR, TRAP).

### Q95
- chapter: 2
- topic: Interrupts
- question: The vector address for RST 5 in the 8085 is:
- options:
  - A) 0000H
  - B) 0024H
  - C) 0020H
  - D) 0028H
- answer: D
- reasoning: The RST n vector address equals n × 8, so RST 5 = 5 × 8 = 40 = 0028H.
- tip: RST n vector = n × 8 (in hex). RST 0 → 0000H, RST 1 → 0008H, RST 5 → 0028H.

### Q96
- chapter: 2
- topic: 8085 flags
- question: Which flag is NOT present in the 8085?
- options:
  - A) Overflow
  - B) Zero
  - C) Carry
  - D) Sign
- answer: A
- reasoning: The 8085 has five flags — Sign, Zero, Auxiliary Carry, Parity and Carry — but no dedicated Overflow flag (the 8086 adds one).
- tip: 8085 flags (5): Sign, Zero, Auxiliary Carry, Parity, Carry. No Overflow flag — the 8086 adds it. A common trick question.

### Q97
- chapter: 2
- topic: 8085 flags
- question: The parity flag is set when the result has:
- options:
  - A) A zero value
  - B) A negative value
  - C) An even number of 1s
  - D) An odd number of 1s
- answer: C
- reasoning: In the 8085 the parity flag is set to 1 when the result contains an even number of 1s (even parity).
- tip: 8085 parity flag = 1 for an EVEN number of 1s. The Sign flag = MSB; the Zero flag = result is 0.

### Q98
- chapter: 2
- topic: Bus structure
- question: Tristate logic has which three states?
- options:
  - A) High, Low, High-impedance
  - B) Positive, Negative, Zero
  - C) On, Off, Reset
  - D) 0, 1, 2
- answer: A
- reasoning: Tristate outputs add a high-impedance (disconnected) state to the usual high and low, allowing multiple devices to share a bus.
- tip: Tristate: 0, 1, and high-impedance (Z). Essential for shared buses — only one driver is active at a time.

### Q99
- chapter: 2
- topic: Circuit types
- question: A combinational circuit's output depends on:
- options:
  - A) Memory
  - B) Past inputs
  - C) Present inputs only
  - D) The clock
- answer: C
- reasoning: A combinational circuit has no memory, so its output depends only on the current inputs. A sequential circuit depends on inputs plus stored state.
- tip: Combinational: output = f(present inputs). Sequential: output = f(inputs + stored state), with memory/clock.

### Q100
- chapter: 2
- topic: Number representation
- question: The 2's complement of 0000 is:
- options:
  - A) 0001
  - B) 0000
  - C) 1000
  - D) 1111
- answer: B
- reasoning: Inverting 0000 gives 1111, adding 1 gives 10000, and dropping the overflow carry returns 0000 — zero has a single representation.
- tip: The 2's complement of 0 is 0 (a single zero representation — the key advantage over 1's complement).

---

# CHAPTER 3 — Programming Language & Its Applications (50)

### Q101
- chapter: 3
- topic: C operators
- question: What is the output of printf("%d", 10 % 3); in C?
- options:
  - A) 3.33
  - B) 1
  - C) 3
  - D) 0
- answer: B
- reasoning: The modulo operator returns the remainder of integer division. 10 ÷ 3 = 3 remainder 1, so 10 % 3 = 1.
- tip: % gives the remainder; / gives the quotient (10/3 = 3). Use % for even/odd tests, cycling indices, and digit extraction.

### Q102
- chapter: 3
- topic: Storage classes
- question: Which storage class in C retains its value between function calls?
- options:
  - A) register
  - B) auto
  - C) extern
  - D) static
- answer: D
- reasoning: A static local variable keeps its value between calls and is initialized only once. auto variables are recreated each call.
- tip: auto (default local), static (persists, default 0), register (CPU-register hint), extern (defined elsewhere).

### Q103
- chapter: 3
- topic: Pointers and arrays
- question: In C, the expression a[i] is equivalent to:
- options:
  - A) *(a) + i
  - B) *(a + i)
  - C) *a × i
  - D) a + i
- answer: B
- reasoning: Array indexing a[i] is exactly *(a + i): the array name decays to a pointer, i is scaled and added, then dereferenced. This is why a[i] == i[a] is valid.
- tip: a[i] ≡ *(a+i) ≡ i[a]. The array name is a pointer to the first element. This explains zero-indexing.

### Q104
- chapter: 3
- topic: C++ objects
- question: What does the 'this' pointer in C++ refer to?
- options:
  - A) A static member
  - B) The base class
  - C) The parent function
  - D) The current object
- answer: D
- reasoning: The 'this' pointer holds the address of the current object on which a member function is invoked.
- tip: 'this' = the current object. Used to resolve name conflicts (this->x = x) and to return *this for method chaining. Static methods have no 'this'.

### Q105
- chapter: 3
- topic: Polymorphism
- question: Which OOP concept occurs when a derived class redefines a base class method?
- options:
  - A) Overriding
  - B) Abstraction
  - C) Encapsulation
  - D) Overloading
- answer: A
- reasoning: Overriding is when a derived class provides its own version of a base class method (same name and signature), enabling runtime polymorphism.
- tip: Overriding: same name + signature, derived class, runtime (needs virtual). Overloading: same name, different params, compile-time.

### Q106
- chapter: 3
- topic: Destructors
- question: What is a destructor in C++ used for?
- options:
  - A) Comparing objects
  - B) Creating objects
  - C) Releasing resources when an object is destroyed
  - D) Copying objects
- answer: C
- reasoning: A destructor (~ClassName()) is called automatically when an object is destroyed and releases resources such as memory or files. It has no return type, takes no arguments and cannot be overloaded.
- tip: Destructor: ~ClassName(), auto-called, used for cleanup. Make base destructors virtual when using inheritance.

### Q107
- chapter: 3
- topic: Memory management
- question: The 'new' operator in C++ allocates memory on the:
- options:
  - A) Register
  - B) Heap
  - C) Stack
  - D) Code segment
- answer: B
- reasoning: The 'new' operator dynamically allocates memory on the heap and returns a pointer; the memory persists until freed with 'delete'.
- tip: new → heap (manual delete required). Local variables → stack (automatic cleanup). Forgetting delete causes a memory leak.

### Q108
- chapter: 3
- topic: Undefined behavior
- question: What is the result of: int x = 5; x = x++ + ++x; on a typical compiler?
- options:
  - A) 12
  - B) 10
  - C) 11
  - D) Undefined behavior
- answer: D
- reasoning: Modifying x multiple times between sequence points in one expression is undefined behavior in C/C++, so the result is not guaranteed.
- tip: Multiple modifications of a variable in one expression without a sequence point = undefined behavior. Avoid such expressions.

### Q109
- chapter: 3
- topic: Type qualifiers
- question: Which keyword prevents a variable from being modified in C?
- options:
  - A) register
  - B) const
  - C) volatile
  - D) static
- answer: B
- reasoning: The const qualifier makes a variable read-only. volatile, by contrast, tells the compiler the variable may change unexpectedly and should not be optimized away.
- tip: const = read-only. volatile = may change externally. They can combine ("const volatile") in embedded systems.

### Q110
- chapter: 3
- topic: Recursion
- question: A function that calls itself is called a:
- options:
  - A) Recursive function
  - B) Friend function
  - C) Inline function
  - D) Virtual function
- answer: A
- reasoning: A recursive function calls itself to break a problem into smaller subproblems and needs a base case to terminate, otherwise it overflows the stack.
- tip: Recursion needs a base case plus a recursive case. It uses stack space and is often convertible to iteration.

### Q111
- chapter: 3
- topic: Friend functions
- question: In C++, a friend function can access:
- options:
  - A) No members
  - B) Only private members
  - C) Only public members
  - D) Private and protected members of the class
- answer: D
- reasoning: A friend function can access the private and protected members of a class even though it is not a member function. It is declared with the friend keyword inside the class.
- tip: friend function: accesses private/protected members. Used for operator overloading (<<). Friendship is not inherited or mutual.

### Q112
- chapter: 3
- topic: Function pointers
- question: The correct way to declare a pointer to a function returning int and taking no arguments is:
- options:
  - A) int *fp();
  - B) (int*) fp();
  - C) int *fp;
  - D) int (*fp)();
- answer: D
- reasoning: int (*fp)(); declares fp as a pointer to a function. The parentheses around *fp are essential; without them int *fp() declares a function returning a pointer to int.
- tip: Function pointer: return_type (*name)(params). The parentheses around (*name) are critical. Used for callbacks and dispatch tables.

### Q113
- chapter: 3
- topic: C language rules
- question: The default return type of a C function (in old C, if not specified) is:
- options:
  - A) int
  - B) void
  - C) char
  - D) float
- answer: A
- reasoning: In old C (pre-C99) a missing return type defaults to int. C99 and later removed this implicit-int rule.
- tip: Old C: missing return type → int. C99+ requires explicit types. Always specify return types.

### Q114
- chapter: 3
- topic: Virtual functions
- question: What does the 'virtual' keyword enable in C++?
- options:
  - A) Dynamic (late) binding
  - B) Faster execution
  - C) Memory saving
  - D) Static binding
- answer: A
- reasoning: The virtual keyword enables dynamic (late) binding, so the call is resolved at runtime using the vtable based on the actual object type.
- tip: virtual → dynamic/late binding (runtime via vtable). Without it → static binding. Needed for runtime polymorphism.

### Q115
- chapter: 3
- topic: C library
- question: In C, which header file is needed for malloc() and free()?
- options:
  - A) stdlib.h
  - B) math.h
  - C) string.h
  - D) stdio.h
- answer: A
- reasoning: malloc, calloc, realloc and free are declared in stdlib.h. stdio.h is for I/O, string.h for strings, and math.h for math functions.
- tip: stdio.h (printf/scanf), stdlib.h (malloc/free/atoi/rand), string.h (strcpy/strlen), math.h (sqrt/pow).

### Q116
- chapter: 3
- topic: Abstract classes
- question: A class that cannot be instantiated and is meant to be inherited is called a(n):
- options:
  - A) Abstract class
  - B) Static class
  - C) Final class
  - D) Inline class
- answer: A
- reasoning: An abstract class has at least one pure virtual function, so it cannot be instantiated and serves as a base; derived classes must implement the pure virtual functions.
- tip: Abstract class: has a pure virtual function (=0), cannot be instantiated, must be inherited. All-pure-virtual ≈ an interface.

### Q117
- chapter: 3
- topic: C++ gotchas
- question: What is the size of an empty class object in C++?
- options:
  - A) 8 bytes
  - B) 0 bytes
  - C) 1 byte
  - D) 4 bytes
- answer: C
- reasoning: An empty class in C++ has a size of 1 byte (not 0) so that each object gets a unique memory address.
- tip: Empty class size = 1 byte (ensures unique addresses). A classic gotcha. Members add size, subject to padding/alignment.

### Q118
- chapter: 3
- topic: Operator overloading
- question: Which operator cannot be overloaded in C++?
- options:
  - A) []
  - B) ==
  - C) +
  - D) ::
- answer: D
- reasoning: The scope resolution operator :: cannot be overloaded. The other non-overloadable operators are . , .* , ?: and sizeof.
- tip: Cannot overload: :: . .* ?: sizeof. Everything else (+, [], ==, <<, =) can be overloaded.

### Q119
- chapter: 3
- topic: C strings
- question: In C, a string is terminated by which character?
- options:
  - A) Tab
  - B) Space
  - C) Null character ( )
  - D) Newline (
)
- answer: C
- reasoning: C strings are null-terminated with the '\0' character (ASCII 0), which marks the end. A char array therefore needs one extra byte for it.
- tip: C strings end with '\0'. "Hello" needs 6 bytes. strlen counts up to (but excludes) the null. A missing null causes buffer overruns.

### Q120
- chapter: 3
- topic: OOP concepts
- question: Which of the following is NOT a feature of object-oriented programming?
- options:
  - A) Compilation
  - B) Polymorphism
  - C) Inheritance
  - D) Encapsulation
- answer: A
- reasoning: The four pillars of OOP are abstraction, encapsulation, inheritance and polymorphism. Compilation is a general process for all paradigms, not an OOP-specific feature.
- tip: OOP pillars: Abstraction, Encapsulation, Inheritance, Polymorphism ("A PIE"). Compilation is a distractor.

### Q121
- chapter: 3
- topic: C identifiers
- question: Which of the following is a valid variable declaration in C?
- options:
  - A) int x-1;
  - B) int 1x;
  - C) int float;
  - D) int x1;
- answer: D
- reasoning: An identifier cannot start with a digit (1x), contain a hyphen (x-1), or be a keyword (float). x1 is valid.
- tip: C identifiers: start with a letter or underscore, then letters/digits/underscores. No keywords, no leading digit, no special chars.

### Q122
- chapter: 3
- topic: Data sizes
- question: printf("%d", sizeof(int)); on a 32-bit system typically outputs:
- options:
  - A) 1
  - B) 8
  - C) 4
  - D) 2
- answer: C
- reasoning: int is typically 4 bytes on modern systems, and sizeof returns the size in bytes.
- tip: Typical sizes: char=1, short=2, int=4, long=4/8, double=8. Use sizeof rather than assuming.

### Q123
- chapter: 3
- topic: C operators
- question: The ternary operator in C is:
- options:
  - A) ::
  - B) ?:
  - C) ->
  - D) &&
- answer: B
- reasoning: The ternary operator condition ? value_if_true : value_if_false is a compact form of if-else.
- tip: Ternary ?: = compact if-else. x = (a>b) ? a : b assigns the larger. It is the only three-operand C operator.

### Q124
- chapter: 3
- topic: Loops
- question: Which loop is guaranteed to execute at least once?
- options:
  - A) while
  - B) nested for
  - C) for
  - D) do-while
- answer: D
- reasoning: A do-while loop checks its condition after the body, so it always runs at least once. for and while check before the body.
- tip: do-while: condition after body → runs ≥1 time. for/while: condition before → may run 0 times.

### Q125
- chapter: 3
- topic: Control flow
- question: The 'break' statement in a loop:
- options:
  - A) Restarts the loop
  - B) Exits the loop
  - C) Skips one iteration
  - D) Ends the program
- answer: B
- reasoning: break exits the nearest enclosing loop or switch immediately. continue, by contrast, skips to the next iteration.
- tip: break = exit the loop/switch. continue = skip to the next iteration. Don't confuse the two.

### Q126
- chapter: 3
- topic: Pointers and arrays
- question: In C, an array name represents:
- options:
  - A) The array size
  - B) A copy of the array
  - C) The first element's value
  - D) The address of the first element
- answer: D
- reasoning: An array name decays to a pointer to its first element, which is why arrays are effectively passed by reference to functions.
- tip: Array name = pointer to element[0]. a[i] ≡ *(a+i). Arrays are passed by reference (no copy) to functions.

### Q127
- chapter: 3
- topic: Parameter passing
- question: Passing an argument by value to a function means:
- options:
  - A) Nothing is passed
  - B) The original is modified
  - C) A copy is passed; the original is unchanged
  - D) The address is passed
- answer: C
- reasoning: Pass-by-value copies the argument, so modifications stay local and the original is unchanged. Use pointers or references to modify the original.
- tip: Pass by value: copy, original safe. Pass by reference/pointer: original can be modified. C is pass-by-value.

### Q128
- chapter: 3
- topic: Dynamic allocation
- question: The correct way to dynamically allocate memory for 10 integers in C is:
- options:
  - A) new int[10]
  - B) alloc(10)
  - C) malloc(10)
  - D) malloc(10 * sizeof(int))
- answer: D
- reasoning: malloc takes a size in bytes, so the count is multiplied by sizeof(int). (new is C++, not C.)
- tip: malloc(n * sizeof(type)) returns void*. Always free() it and check for NULL. C++ uses new/delete.

### Q129
- chapter: 3
- topic: Structures and unions
- question: The difference between a structure and a union is:
- options:
  - A) No difference
  - B) Struct is faster
  - C) Union members share memory; struct members have separate memory
  - D) Union has more members
- answer: C
- reasoning: A union's members share a single block of memory (the size of the largest member), while a struct gives each member its own separate space.
- tip: Struct: separate memory (size = sum + padding). Union: shared memory (size = largest member, one active at a time).

### Q130
- chapter: 3
- topic: Recursion
- question: Recursion uses which data structure internally?
- options:
  - A) Heap
  - B) Tree
  - C) Stack
  - D) Queue
- answer: C
- reasoning: Each recursive call pushes a stack frame (parameters, locals, return address) onto the call stack; deep recursion can overflow it.
- tip: Recursion uses the call stack (LIFO). A base case stops it. Too deep → stack overflow.

### Q131
- chapter: 3
- topic: C++ operators
- question: In C++, the scope resolution operator is:
- options:
  - A) .
  - B) ->
  - C) ::
  - D) &
- answer: C
- reasoning: The :: operator is used to define members outside a class, access the global scope, and reach static members.
- tip: :: = scope resolution (ClassName::method, ::global). It cannot be overloaded.

### Q132
- chapter: 3
- topic: Constructors
- question: A constructor that takes no arguments is called a:
- options:
  - A) Parameterized constructor
  - B) Default constructor
  - C) Virtual constructor
  - D) Copy constructor
- answer: B
- reasoning: A default constructor takes no arguments; the compiler supplies one only if you define no constructors yourself.
- tip: Default: no args. Parameterized: takes args. Copy: takes a same-class reference. C++ has no "virtual constructor".

### Q133
- chapter: 3
- topic: Constructors
- question: A copy constructor takes a parameter of type:
- options:
  - A) int
  - B) void
  - C) Pointer to int
  - D) Reference to the same class
- answer: D
- reasoning: A copy constructor has the signature ClassName(const ClassName& obj). It must take the parameter by reference; passing by value would cause infinite recursion.
- tip: Copy constructor: ClassName(const ClassName&). Must be by reference. Called when copying or initializing from another object.

### Q134
- chapter: 3
- topic: Operator overloading
- question: Operator overloading allows:
- options:
  - A) Operators to be deleted
  - B) Existing operators to work on user-defined types
  - C) Precedence to change
  - D) New operators to be created
- answer: B
- reasoning: Operator overloading lets you redefine existing operators for your own classes, but you cannot invent new symbols or change precedence or arity.
- tip: Operator overloading: redefine existing operators for your types. Can't create new operators or change precedence/arity.

### Q135
- chapter: 3
- topic: Inheritance
- question: Which inheritance type causes the 'diamond problem'?
- options:
  - A) Single
  - B) Multilevel
  - C) Hierarchical
  - D) Multiple
- answer: D
- reasoning: Multiple inheritance from a shared common ancestor produces two copies of the inherited members (the diamond problem), which is solved by virtual inheritance.
- tip: Diamond problem: multiple inheritance from a shared ancestor → duplicate members. Fix: virtual base class. Java avoids it.

### Q136
- chapter: 3
- topic: Access control
- question: In public inheritance, a base class's protected members become ____ in the derived class.
- options:
  - A) Protected
  - B) Public
  - C) Private
  - D) Inaccessible
- answer: A
- reasoning: With public inheritance, public stays public and protected stays protected; private members are never directly inherited.
- tip: Public inheritance: public→public, protected→protected, private→inaccessible. Protected is reachable by derived classes only.

### Q137
- chapter: 3
- topic: Virtual functions
- question: A pure virtual function is declared by:
- options:
  - A) Assigning = 0
  - B) Adding 'static'
  - C) Using 'final'
  - D) Adding 'const'
- answer: A
- reasoning: Writing virtual void f() = 0; makes a function pure virtual, which makes its class abstract; derived classes must override it.
- tip: Pure virtual: = 0 → abstract class (cannot instantiate). Derived classes must override it. It defines an interface.

### Q138
- chapter: 3
- topic: Binding
- question: Dynamic binding in C++ is resolved at:
- options:
  - A) Preprocessing
  - B) Runtime
  - C) Compile time
  - D) Link time
- answer: B
- reasoning: Virtual functions use the vtable to resolve calls at runtime (late binding), whereas non-virtual calls bind at compile time.
- tip: Dynamic/late binding (virtual functions) = runtime via vtable. Static/early binding = compile time.

### Q139
- chapter: 3
- topic: File handling
- question: Which stream class is used for file input in C++?
- options:
  - A) ifstream
  - B) fstream
  - C) iostream
  - D) ofstream
- answer: A
- reasoning: ifstream is the input file stream (for reading). ofstream is for output (writing) and fstream handles both.
- tip: ifstream = read, ofstream = write, fstream = both. From <fstream>. Use >> and << for I/O, and remember to close().

### Q140
- chapter: 3
- topic: Templates
- question: A function template allows:
- options:
  - A) No parameters
  - B) Only int parameters
  - C) The same function logic for different data types
  - D) Faster compilation
- answer: C
- reasoning: A function template (template<class T>) writes type-generic code, and the compiler generates type-specific versions as needed.
- tip: Template = generic programming (one definition, many types). The STL is built on templates.

### Q141
- chapter: 3
- topic: STL
- question: The STL container that stores unique sorted elements is:
- options:
  - A) vector
  - B) set
  - C) queue
  - D) list
- answer: B
- reasoning: std::set stores unique elements in sorted order (typically a balanced BST), whereas vector and list allow duplicates and preserve insertion order.
- tip: STL: vector (dynamic array), list (linked list), set (unique sorted), map (sorted key-value), unordered_* (hash-based).

### Q142
- chapter: 3
- topic: Exception handling
- question: In exception handling, the 'throw' keyword is used to:
- options:
  - A) End the program
  - B) Raise an exception
  - C) Ignore an exception
  - D) Catch an exception
- answer: B
- reasoning: throw raises (signals) an exception, which a matching catch block then handles. try wraps the risky code.
- tip: try (risky code) → throw (raise exception) → catch (handle it). Order matters; catch(...) catches everything.

### Q143
- chapter: 3
- topic: Exception handling
- question: The catch(...) block catches:
- options:
  - A) Only integer exceptions
  - B) Only the last exception
  - C) No exceptions
  - D) All exceptions
- answer: D
- reasoning: catch(...) is the catch-all handler for any exception type and should be placed last, after the specific handlers.
- tip: catch(...) = catch-all (any type). Put it last. Specific handlers must come before the catch-all.

### Q144
- chapter: 3
- topic: Access specifiers
- question: Which is NOT a valid access specifier in C++?
- options:
  - A) public
  - B) internal
  - C) private
  - D) protected
- answer: B
- reasoning: C++ has public, private and protected. "internal" is a C# keyword, not C++.
- tip: C++ access specifiers: public, private, protected. "internal" is C#. A class defaults to private; a struct to public.

### Q145
- chapter: 3
- topic: Static members
- question: The 'static' keyword for a class data member means:
- options:
  - A) It cannot be accessed
  - B) It is private
  - C) It is constant
  - D) One copy is shared by all objects
- answer: D
- reasoning: A static data member belongs to the class rather than to individual objects, so all instances share a single copy of it.
- tip: static data member: one shared copy across all objects (class-level), defined outside the class. A static function has no 'this'.

### Q146
- chapter: 3
- topic: this pointer
- question: The 'this' pointer is NOT available in:
- options:
  - A) Member functions
  - B) Constructors
  - C) Static member functions
  - D) Destructors
- answer: C
- reasoning: Static member functions belong to the class rather than to an object, so they have no 'this' pointer.
- tip: 'this' is available in normal member functions, constructors and destructors, but NOT in static functions.

### Q147
- chapter: 3
- topic: Destructors
- question: A virtual destructor is needed when:
- options:
  - A) Never
  - B) The class has no members
  - C) Deleting a derived object through a base class pointer
  - D) The class is final
- answer: C
- reasoning: A virtual destructor ensures the derived class's destructor runs when an object is deleted through a base class pointer, preventing resource leaks.
- tip: Make base destructors virtual when using polymorphism (delete via a base pointer). Otherwise the derived destructor is skipped.

### Q148
- chapter: 3
- topic: Integer division
- question: The output of: int a=5, b=2; printf("%d", a/b); is:
- options:
  - A) 2.0
  - B) 2.5
  - C) 2
  - D) 3
- answer: C
- reasoning: Integer division truncates the fractional part, so 5/2 = 2 (not rounded to 3).
- tip: Integer division truncates toward zero (5/2 = 2). For a decimal result cast to float: (float)a/b. 5%2 gives the remainder 1.

### Q149
- chapter: 3
- topic: Inline functions
- question: Inline functions are used to:
- options:
  - A) Reduce code size
  - B) Avoid function-call overhead for small functions
  - C) Add recursion
  - D) Hide data
- answer: B
- reasoning: The compiler replaces an inline call with the function body, eliminating call overhead, which is most beneficial for small functions.
- tip: inline suggests replacing a call with the body (avoids call overhead). Best for tiny functions. It is only a hint to the compiler.

### Q150
- chapter: 3
- topic: C++ I/O
- question: Which header is required for cout and cin in C++?
- options:
  - A) <stdio.h>
  - B) <conio.h>
  - C) <iostream>
  - D) <fstream>
- answer: C
- reasoning: cout, cin and cerr are declared in <iostream> in the std namespace.
- tip: <iostream> → cout, cin, cerr (std namespace). Use std:: or "using namespace std;". <fstream> is for files, <iomanip> for formatting.

# CHAPTER 4 — Computer Organization & Embedded Systems (50)

### Q151
- chapter: 4
- topic: CPU architecture
- question: RISC architecture is characterized by:
- options:
  - A) Many complex variable-length instructions
  - B) No pipelining
  - C) Microprogrammed control only
  - D) Few simple fixed-length instructions and many registers
- answer: D
- reasoning: RISC keeps the instruction set small and uniform so most instructions execute in one cycle, using fixed-length instructions and many registers. CISC is the opposite — complex, variable-length instructions.
- tip: RISC: simple, fixed-length, many registers, single-cycle, hardwired (ARM/MIPS). CISC: complex, variable-length, microcode (x86).

### Q152
- chapter: 4
- topic: Pipelining
- question: Pipelining improves processor performance by:
- options:
  - A) Reducing the instruction count
  - B) Reducing the time for a single instruction
  - C) Increasing memory size
  - D) Overlapping the execution stages of multiple instructions
- answer: D
- reasoning: Pipelining overlaps the stages (fetch, decode, execute...) of multiple instructions like an assembly line, raising throughput rather than the speed of any single instruction.
- tip: Pipelining improves throughput, not single-instruction latency. A classic 5-stage pipeline: IF, ID, EX, MEM, WB.

### Q153
- chapter: 4
- topic: Pipeline hazards
- question: A hazard caused by an instruction needing the result of a previous, incomplete instruction is a:
- options:
  - A) Structural hazard
  - B) Data hazard
  - C) Memory hazard
  - D) Control hazard
- answer: B
- reasoning: A data hazard occurs when an instruction depends on a result not yet produced by an earlier instruction (Read-After-Write is most common). It is handled by forwarding or stalling.
- tip: Data hazard = dependency (fix: forwarding/stall). Control hazard = branches (fix: prediction). Structural = resource conflict.

### Q154
- chapter: 4
- topic: Memory hierarchy
- question: Cache memory is placed between:
- options:
  - A) Registers and ALU
  - B) Main memory and disk
  - C) Disk and I/O
  - D) CPU and main memory
- answer: D
- reasoning: Cache sits between the CPU and main memory as a small, fast buffer holding frequently used data, reducing average memory access time.
- tip: Hierarchy (fast→slow): registers > L1 > L2 > L3 > RAM > SSD > HDD. Closer to the CPU = faster, smaller, costlier.

### Q155
- chapter: 4
- topic: Cache mapping
- question: In direct-mapped cache, each memory block maps to:
- options:
  - A) No line
  - B) A set of lines
  - C) Any cache line
  - D) Exactly one cache line
- answer: D
- reasoning: In direct mapping each memory block maps to exactly one cache line (block address mod number of lines). It is simple and fast but causes conflict misses.
- tip: Direct-mapped: 1 line per block (cheap, conflict misses). Set-associative: n lines per set. Fully associative: any line.

### Q156
- chapter: 4
- topic: Locality
- question: The principle that justifies the use of cache memory is:
- options:
  - A) Locality of reference
  - B) DMA
  - C) Interrupts
  - D) Virtual memory
- answer: A
- reasoning: Locality of reference — temporal (reusing the same data) and spatial (using nearby data) — means recently and nearby-used data is likely to be used again, which cache exploits.
- tip: Temporal locality → keep recent data in cache. Spatial locality → load whole cache blocks. Both make caching effective.

### Q157
- chapter: 4
- topic: Cache replacement
- question: Which cache replacement policy removes the block unused for the longest time?
- options:
  - A) LRU
  - B) FIFO
  - C) Random
  - D) MRU
- answer: A
- reasoning: LRU (Least Recently Used) evicts the block that has gone unused the longest, exploiting temporal locality. FIFO evicts the oldest-loaded block regardless of use.
- tip: LRU = least recently used (good, immune to Belady's anomaly). FIFO = oldest loaded (simple, can suffer Belady's anomaly).

### Q158
- chapter: 4
- topic: Addressing modes
- question: Which addressing mode has the operand value within the instruction itself?
- options:
  - A) Indirect
  - B) Immediate
  - C) Direct
  - D) Indexed
- answer: B
- reasoning: In immediate addressing the operand (actual data) is part of the instruction. Direct gives the operand's address; indirect gives the address of the address.
- tip: Immediate: data in instruction. Direct: address in instruction. Indirect: address of address. Immediate is fastest (no memory fetch).

### Q159
- chapter: 4
- topic: Memory addressing
- question: The number of address lines required to address 1 KB of memory is:
- options:
  - A) 8
  - B) 16
  - C) 10
  - D) 20
- answer: C
- reasoning: 1 KB = 1024 = 2¹⁰ bytes, so 10 address lines are needed (each combination addresses one byte).
- tip: Address lines = log₂(size). 1KB→10, 1MB→20, 1GB→30. Memory size = 2^(address lines).

### Q160
- chapter: 4
- topic: Control hazards
- question: A control hazard in a pipeline is caused by:
- options:
  - A) Memory access
  - B) Branch instructions
  - C) A resource conflict
  - D) A data dependency
- answer: B
- reasoning: Control (branch) hazards arise because the pipeline does not know the next instruction to fetch until a branch is resolved. They are reduced by branch prediction or delay slots.
- tip: Control hazard = branches. Fix: branch prediction, delay slots, stalling. A misprediction flushes the pipeline.

### Q161
- chapter: 4
- topic: Virtual memory
- question: Virtual memory allows a program to:
- options:
  - A) Avoid using cache
  - B) Bypass the OS
  - C) Use more memory than is physically available
  - D) Run faster than the CPU clock
- answer: C
- reasoning: Virtual memory lets a program use a logical address space larger than physical RAM by keeping inactive parts on disk and paging them in on demand; the OS maps addresses via page tables.
- tip: Virtual memory: program sees more memory than physical RAM, using disk as backing store (paging). Excess paging → thrashing.

### Q162
- chapter: 4
- topic: Memory hierarchy
- question: In a memory hierarchy, which is the fastest?
- options:
  - A) Main memory (RAM)
  - B) Hard disk
  - C) CPU registers
  - D) Cache
- answer: C
- reasoning: CPU registers are the fastest (and smallest) storage, accessible in a single clock cycle, since they sit inside the CPU core.
- tip: Registers (~1 cycle) > cache > RAM (~100-200 cycles) > SSD > HDD. Faster = smaller and more expensive.

### Q163
- chapter: 4
- topic: I/O organization
- question: Memory-mapped I/O means I/O devices:
- options:
  - A) Share the memory address space
  - B) Are accessed only by interrupts
  - C) Are accessed only by DMA
  - D) Use a separate I/O address space
- answer: A
- reasoning: In memory-mapped I/O, device registers occupy the same address space as memory and use normal load/store instructions. Isolated/port-mapped I/O uses a separate space with special IN/OUT instructions.
- tip: Memory-mapped I/O: shared space, normal instructions (ARM). Port-mapped I/O: separate space, IN/OUT (x86). Embedded systems usually use memory-mapped.

### Q164
- chapter: 4
- topic: DMA
- question: A DMA mode in which the controller seizes the bus and transfers a whole block before releasing it is:
- options:
  - A) Transparent mode
  - B) Interleaved mode
  - C) Burst mode
  - D) Cycle stealing
- answer: C
- reasoning: In burst (block) mode the DMA controller takes the bus and transfers a full block at once (fastest, CPU idle meanwhile). Cycle stealing transfers one word at a time, letting the CPU run between transfers.
- tip: DMA modes: burst (whole block, CPU idle, fastest), cycle stealing (one word at a time), transparent (only when CPU isn't using the bus).

### Q165
- chapter: 4
- topic: Bus structure
- question: The bus that carries memory addresses is the:
- options:
  - A) Data bus
  - B) Address bus
  - C) Control bus
  - D) Power bus
- answer: B
- reasoning: The address bus carries the address the CPU wants to access; it is unidirectional (CPU→memory) and its width sets the addressable memory size. The data bus carries the data, the control bus the control signals.
- tip: Address bus: unidirectional, width sets memory size. Data bus: bidirectional, width sets word size. Control bus: read/write, clock, interrupts.

### Q166
- chapter: 4
- topic: Embedded systems
- question: An embedded system is best described as:
- options:
  - A) A general-purpose computer
  - B) A dedicated computer within a larger device
  - C) A supercomputer
  - D) Only a microcontroller chip
- answer: B
- reasoning: An embedded system is a specialized computer designed for a dedicated function inside a larger device (washing machine, car ECU, etc.), not a general-purpose machine.
- tip: Embedded system: dedicated function, real-time constraints, resource-limited, often uses an RTOS. Hardware + software together.

### Q167
- chapter: 4
- topic: Real-time systems
- question: A hard real-time system:
- options:
  - A) Has no deadlines
  - B) Must meet deadlines or the system fails
  - C) Tolerates deadline misses
  - D) Is always battery-powered
- answer: B
- reasoning: In a hard real-time system, missing a deadline is a catastrophic failure (e.g., flight control, ABS, pacemaker). A soft real-time system tolerates occasional misses with degraded quality.
- tip: Hard real-time: deadline miss = failure (safety-critical). Soft real-time: occasional miss = acceptable (streaming). RTOS guarantees deadlines.

### Q168
- chapter: 4
- topic: Hardware description
- question: VHDL is a:
- options:
  - A) Scripting language
  - B) Programming language for applications
  - C) Hardware description language
  - D) Database language
- answer: C
- reasoning: VHDL (VHSIC Hardware Description Language) describes the behavior and structure of digital hardware for FPGAs and ASICs; its code is concurrent, modeling parallel hardware.
- tip: VHDL and Verilog = HDLs for digital hardware. HDL code is concurrent (parallel), unlike sequential software. FPGAs use HDLs.

### Q169
- chapter: 4
- topic: CPU components
- question: Which register holds the instruction currently being executed?
- options:
  - A) Program Counter
  - B) Instruction Register
  - C) Stack Pointer
  - D) Accumulator
- answer: B
- reasoning: The Instruction Register (IR) holds the instruction being decoded and executed; the Program Counter (PC) holds the address of the next instruction.
- tip: IR = current instruction. PC = address of next instruction. MAR = memory address register. Fetch: PC→MAR, memory→IR, PC increments.

### Q170
- chapter: 4
- topic: Harvard architecture
- question: The Harvard architecture differs from the Von Neumann architecture by having:
- options:
  - A) No memory
  - B) Only one register
  - C) No ALU
  - D) Separate memories for instructions and data
- answer: D
- reasoning: Harvard architecture uses separate memories and buses for instructions and data, allowing simultaneous access, while Von Neumann shares one memory (the Von Neumann bottleneck).
- tip: Von Neumann: shared instruction+data memory (simpler, bottleneck). Harvard: separate memories (faster, parallel access). DSPs/MCUs often use Harvard.

### Q171
- chapter: 4
- topic: Cache performance
- question: A cache hit means:
- options:
  - A) The CPU stalls
  - B) Data must be fetched from disk
  - C) The cache is full
  - D) Data is found in cache
- answer: D
- reasoning: A cache hit occurs when the requested data is found in the cache, avoiding a slower main-memory access. A miss means the data must be fetched from a lower level.
- tip: Hit = found in cache (fast). Miss = not found, fetch from lower level (slow). Hit ratio = hits/(hits+misses). Higher is better.

### Q172
- chapter: 4
- topic: Interrupts
- question: An interrupt that cannot be ignored by the processor is a:
- options:
  - A) Maskable interrupt
  - B) Software interrupt
  - C) Vectored interrupt
  - D) Non-maskable interrupt
- answer: D
- reasoning: A non-maskable interrupt (NMI) cannot be disabled and is always serviced, reserved for critical events like power failure. Maskable interrupts can be disabled by software.
- tip: NMI = always serviced, critical events (power failure). Maskable = can be disabled. In 8085, TRAP is non-maskable; INTR/RST are maskable.

### Q173
- chapter: 4
- topic: Spatial locality
- question: Spatial locality refers to accessing:
- options:
  - A) Nearby memory locations
  - B) The same location repeatedly
  - C) Distant locations
  - D) Random locations
- answer: A
- reasoning: Spatial locality is the tendency to access memory locations near recently accessed ones (e.g., consecutive array elements). Temporal locality is reusing the same location soon.
- tip: Spatial = nearby addresses (arrays, sequential code) → cache blocks. Temporal = same address reused soon → keep recent data.

### Q174
- chapter: 4
- topic: Pipeline performance
- question: An ideal 5-stage pipeline can speed up execution by a factor of up to:
- options:
  - A) 25
  - B) 10
  - C) 2
  - D) 5
- answer: D
- reasoning: An ideal n-stage pipeline gives up to n-times speedup because n instructions are in flight at once. A 5-stage pipeline ideally gives 5×, though hazards reduce this.
- tip: Ideal pipeline speedup = number of stages. 5 stages → up to 5×. Hazards, stalls and fill/drain reduce real speedup.

### Q175
- chapter: 4
- topic: Register speed
- question: Accessing data from a CPU register compared to main memory is:
- options:
  - A) Much faster
  - B) Slower
  - C) Equal
  - D) Dependent on data
- answer: A
- reasoning: Registers are accessed in about one clock cycle, versus tens to hundreds of cycles for RAM, because they are built into the CPU core with no bus delay.
- tip: Register access ≈ 1 cycle; RAM ≈ 100-200 cycles. This gap is why compilers keep hot variables in registers and why cache exists.

### Q176
- chapter: 4
- topic: Cache write policy
- question: A write-through cache:
- options:
  - A) Never writes to memory
  - B) Writes only on eviction
  - C) Writes only to cache
  - D) Writes to both cache and main memory simultaneously
- answer: D
- reasoning: Write-through updates both cache and main memory on every write, keeping them consistent but with more memory traffic. Write-back updates memory only when the block is evicted (faster, needs a dirty bit).
- tip: Write-through: update cache + memory together (consistent, more traffic). Write-back: update memory on eviction (faster, uses a dirty bit).

### Q177
- chapter: 4
- topic: Instruction cycle
- question: The fetch-decode-execute cycle is also called the:
- options:
  - A) Clock cycle
  - B) Machine cycle
  - C) Instruction cycle
  - D) Bus cycle
- answer: C
- reasoning: The complete process of fetching, decoding and executing one instruction is the instruction cycle. A machine cycle is a sub-step (e.g., a memory read), and a clock cycle is one tick.
- tip: Instruction cycle = fetch-decode-execute (whole instruction). Machine cycle = a sub-operation. Clock cycle = one tick (smallest).

### Q178
- chapter: 4
- topic: ALU
- question: The component of the CPU that performs arithmetic and logic operations is the:
- options:
  - A) ALU
  - B) Register file
  - C) Control unit
  - D) Cache
- answer: A
- reasoning: The Arithmetic Logic Unit (ALU) performs arithmetic (add, subtract) and logic (AND, OR, NOT) operations. The control unit directs operations; registers store data.
- tip: CPU = ALU (computation) + Control Unit (directs/decodes) + registers (fast storage). The ALU does the actual math/logic.

### Q179
- chapter: 4
- topic: Embedded processors
- question: An ASIC is a chip that is:
- options:
  - A) A general-purpose CPU
  - B) Reprogrammable in the field
  - C) Custom-designed for a specific application
  - D) Only for memory
- answer: C
- reasoning: An ASIC (Application-Specific Integrated Circuit) is custom-built for one application — efficient and fast but not reprogrammable. An FPGA, by contrast, is field-reprogrammable.
- tip: ASIC: custom, fixed function, efficient, expensive to design (high volume). FPGA: reprogrammable, flexible, good for prototyping.

### Q180
- chapter: 4
- topic: Multiprocessors
- question: In a multiprocessor system, multiple processors typically share:
- options:
  - A) Only the clock
  - B) Nothing
  - C) Common memory and I/O
  - D) Only registers
- answer: C
- reasoning: In a (tightly coupled) multiprocessor, processors share common memory and I/O resources, communicating through shared memory. This requires synchronization to avoid conflicts.
- tip: Tightly coupled multiprocessors share memory/I-O (need synchronization). Loosely coupled (distributed) systems have separate memories and message-pass.

### Q181
- chapter: 4
- topic: Microprogramming
- question: A microprogrammed control unit stores control signals as:
- options:
  - A) Hardwired logic gates
  - B) Stack frames
  - C) Microinstructions in control memory
  - D) Cache lines
- answer: C
- reasoning: A microprogrammed control unit stores sequences of microinstructions in a control memory; executing them generates the control signals. A hardwired control unit uses fixed logic instead (faster, less flexible).
- tip: Microprogrammed control: microinstructions in control memory (flexible, slower, CISC). Hardwired control: fixed logic (fast, RISC).

### Q182
- chapter: 4
- topic: Cache misses
- question: A cache miss that occurs on the first-ever access to a block is a:
- options:
  - A) Capacity miss
  - B) Conflict miss
  - C) Compulsory (cold) miss
  - D) Coherence miss
- answer: C
- reasoning: A compulsory (cold-start) miss happens on the first reference to a block, since it was never in the cache. Conflict misses come from mapping collisions, capacity misses from a too-small cache.
- tip: 3 C's of misses: Compulsory (first access), Capacity (cache too small), Conflict (mapping collision). Prefetching reduces compulsory misses.

### Q183
- chapter: 4
- topic: Parallel processing
- question: SIMD stands for:
- options:
  - A) Single Internal Memory Device
  - B) Serial Input Multiple Devices
  - C) Single Instruction Multiple Data
  - D) Sequential Instruction Multiple Decode
- answer: C
- reasoning: SIMD (Single Instruction, Multiple Data) applies one instruction to many data elements at once — ideal for vector and graphics work. It is part of Flynn's taxonomy.
- tip: Flynn's taxonomy: SISD (normal), SIMD (vector/GPU), MISD (rare), MIMD (multicore). SIMD = one instruction on many data items.

### Q184
- chapter: 4
- topic: Memory types
- question: Which memory loses its contents when power is removed?
- options:
  - A) Flash
  - B) ROM
  - C) RAM
  - D) EEPROM
- answer: C
- reasoning: RAM is volatile — it loses its contents when power is removed. ROM, flash and EEPROM are non-volatile and retain data without power.
- tip: Volatile (loses data): RAM (SRAM/DRAM). Non-volatile (keeps data): ROM, flash, EEPROM, SSD. RAM = working memory.

### Q185
- chapter: 4
- topic: RAM types
- question: Which is faster and is used for cache: SRAM or DRAM?
- options:
  - A) DRAM
  - B) Both equal
  - C) SRAM
  - D) Neither
- answer: C
- reasoning: SRAM (Static RAM) is faster and needs no refresh, so it is used for cache; it is also more expensive and less dense. DRAM (Dynamic RAM) is slower, needs refreshing, but is cheaper and denser, used for main memory.
- tip: SRAM: fast, no refresh, expensive → cache. DRAM: slower, needs refresh, cheap, dense → main memory. SRAM uses flip-flops; DRAM uses capacitors.

### Q186
- chapter: 4
- topic: Task scheduling
- question: In an RTOS, the scheduler that always runs the highest-priority ready task is:
- options:
  - A) FCFS
  - B) Round robin
  - C) Random
  - D) Preemptive priority scheduling
- answer: D
- reasoning: Preemptive priority scheduling always runs the highest-priority ready task, preempting lower-priority ones — essential for meeting real-time deadlines.
- tip: RTOS commonly uses preemptive priority scheduling (highest priority runs). Priority inversion is a risk; fix with priority inheritance.

### Q187
- chapter: 4
- topic: Embedded I/O
- question: In embedded systems, a GPIO pin is used for:
- options:
  - A) Only analog signals
  - B) Memory storage
  - C) General-purpose digital input/output
  - D) Only power
- answer: C
- reasoning: A GPIO (General-Purpose Input/Output) pin can be configured by software as a digital input or output — for reading buttons/sensors or driving LEDs/relays.
- tip: GPIO = software-configurable digital I/O pin. Controlled by writing to memory-mapped registers (data direction + data registers).

### Q188
- chapter: 4
- topic: Pipelining
- question: The number of instructions completed per unit time in a pipeline is the:
- options:
  - A) Cycle count
  - B) Throughput
  - C) Clock period
  - D) Latency
- answer: B
- reasoning: Throughput is the number of instructions completed per unit time, which pipelining increases. Latency is the time to complete a single instruction (unchanged or slightly worse with pipelining).
- tip: Throughput = instructions per unit time (pipelining ↑). Latency = time for one instruction (pipelining doesn't reduce it).

### Q189
- chapter: 4
- topic: Cache associativity
- question: A 4-way set-associative cache means each set contains:
- options:
  - A) Only 1 line
  - B) 4 sets
  - C) 4 caches
  - D) 4 cache lines where a block may be placed
- answer: D
- reasoning: In a 4-way set-associative cache, each set has 4 lines, and a memory block can be placed in any of those 4 lines — a compromise between direct-mapped and fully associative.
- tip: n-way set-associative: each set has n lines, block goes in any of them. More ways = fewer conflict misses but costlier search.

### Q190
- chapter: 4
- topic: Endianness
- question: In a little-endian system, the least significant byte is stored at the:
- options:
  - A) Random address
  - B) Middle address
  - C) Lowest address
  - D) Highest address
- answer: C
- reasoning: Little-endian stores the least significant byte at the lowest memory address. Big-endian stores the most significant byte first (at the lowest address).
- tip: Little-endian: LSB at lowest address (x86, ARM). Big-endian: MSB at lowest address (network byte order). "Little end first."

### Q191
- chapter: 4
- topic: Interrupt handling
- question: When an interrupt occurs, the processor first saves the:
- options:
  - A) Disk state
  - B) Program counter and status (context)
  - C) Cache contents
  - D) Entire RAM
- answer: B
- reasoning: On an interrupt, the CPU saves the current context (program counter and status flags) so it can resume after the interrupt service routine completes.
- tip: Interrupt: save context (PC + flags) → run ISR → restore context → resume. The ISR address comes from the interrupt vector table.

### Q192
- chapter: 4
- topic: Watchdog timer
- question: A watchdog timer in an embedded system is used to:
- options:
  - A) Keep accurate time
  - B) Store data
  - C) Reset the system if software hangs
  - D) Generate interrupts only
- answer: C
- reasoning: A watchdog timer resets the system if the software fails to "kick" (reset) it within a set interval, recovering from hangs or crashes — important for unattended embedded systems.
- tip: Watchdog timer: resets the system if software hangs (must be periodically reset/"kicked"). A reliability safeguard for embedded systems.

### Q193
- chapter: 4
- topic: Flynn's taxonomy
- question: A typical single-core processor without vector units is classified as:
- options:
  - A) SISD
  - B) MIMD
  - C) SIMD
  - D) MISD
- answer: A
- reasoning: A simple single-core processor executes one instruction stream on one data stream, which is SISD (Single Instruction, Single Data) in Flynn's taxonomy.
- tip: Flynn's: SISD (single core), SIMD (vector/GPU), MISD (rare), MIMD (multicore/multiprocessor). SISD = classic uniprocessor.

### Q194
- chapter: 4
- topic: Memory interleaving
- question: Memory interleaving improves performance by:
- options:
  - A) Encrypting memory
  - B) Disabling cache
  - C) Spreading addresses across multiple memory banks for parallel access
  - D) Reducing memory size
- answer: C
- reasoning: Memory interleaving distributes consecutive addresses across multiple memory banks so they can be accessed in parallel, increasing effective bandwidth.
- tip: Interleaving: consecutive addresses in different banks → parallel access → higher bandwidth. Helps sequential/burst access (works with locality).

### Q195
- chapter: 4
- topic: Instruction formats
- question: A zero-address instruction format is used in which type of machine?
- options:
  - A) Accumulator machine
  - B) Memory machine
  - C) Stack machine
  - D) Register machine
- answer: C
- reasoning: Zero-address instructions take no explicit operands; they operate on the top of a stack (e.g., ADD pops two operands and pushes the result). These are used in stack machines.
- tip: Address formats: 0-address (stack machine, postfix), 1-address (accumulator), 2/3-address (register machine). Stack uses postfix evaluation.

### Q196
- chapter: 4
- topic: Embedded development
- question: Cross-compilation in embedded development means:
- options:
  - A) Compiling on a host for a different target architecture
  - B) Compiling without errors
  - C) Compiling twice
  - D) Compiling on the target device
- answer: A
- reasoning: Cross-compilation produces code on a powerful host machine (e.g., a PC) for a different target architecture (e.g., an ARM microcontroller) that may be too limited to compile its own code.
- tip: Cross-compiler: runs on host, produces code for a different target architecture. Standard in embedded development (PC → microcontroller).

### Q197
- chapter: 4
- topic: Cache coherence
- question: Cache coherence is a problem mainly in:
- options:
  - A) Multiprocessor systems with per-core caches
  - B) Systems without cache
  - C) Read-only systems
  - D) Single-core systems
- answer: A
- reasoning: Cache coherence is an issue when multiple processors each cache the same memory; one core's write can leave another core's cached copy stale. Protocols like MESI keep caches consistent.
- tip: Cache coherence: keep multiple cores' cached copies consistent. Protocol: MESI (Modified, Exclusive, Shared, Invalid). Only matters with shared data + multiple caches.

### Q198
- chapter: 4
- topic: Pipeline stalls
- question: A pipeline "bubble" is:
- options:
  - A) A stall cycle inserted to resolve a hazard
  - B) An extra register
  - C) A type of cache
  - D) A faster instruction
- answer: A
- reasoning: A bubble is a no-op/stall cycle inserted into the pipeline to delay instructions until a hazard is resolved, which temporarily reduces throughput.
- tip: Pipeline bubble = stall cycle (NOP) inserted for a hazard. Reduces throughput. Forwarding minimizes bubbles for data hazards.

### Q199
- chapter: 4
- topic: I/O techniques
- question: In programmed I/O, the CPU:
- options:
  - A) Uses DMA
  - B) Sleeps until done
  - C) Is free during the transfer
  - D) Continuously polls the device status, busy-waiting
- answer: D
- reasoning: In programmed I/O the CPU continuously checks (polls) the device status and is tied up busy-waiting during the transfer — simple but wasteful. Interrupt-driven I/O and DMA free the CPU.
- tip: Programmed I/O: CPU polls/busy-waits (wasteful). Interrupt-driven: device signals CPU when ready. DMA: bypasses CPU entirely.

### Q200
- chapter: 4
- topic: Embedded constraints
- question: Which is a primary design constraint for most embedded systems?
- options:
  - A) Low power, limited memory, and real-time response
  - B) Cloud-only operation
  - C) Maximum screen size
  - D) Unlimited power and memory
- answer: A
- reasoning: Embedded systems typically must operate under tight constraints — low power consumption, limited memory and processing, and real-time responsiveness — unlike general-purpose computers.
- tip: Embedded constraints: low power, limited RAM/ROM, real-time deadlines, cost, reliability. These drive most embedded design decisions.

# CHAPTER 5 — Computer Networks & Network Security (50)

### Q201
- chapter: 5
- topic: OSI model
- question: The OSI model has how many layers?
- options:
  - A) 4
  - B) 5
  - C) 6
  - D) 7
- answer: D
- reasoning: The OSI model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application. The TCP/IP model condenses these into 4.
- tip: OSI 7 layers (bottom-up): Physical, Data Link, Network, Transport, Session, Presentation, Application. Mnemonic: "Please Do Not Throw Sausage Pizza Away."

### Q202
- chapter: 5
- topic: Network devices
- question: A switch operates at which OSI layer?
- options:
  - A) Data Link
  - B) Transport
  - C) Physical
  - D) Network
- answer: A
- reasoning: A switch operates at the Data Link layer (Layer 2), forwarding frames using MAC addresses to the correct port. A hub is Layer 1; a router is Layer 3.
- tip: Hub/repeater = L1, switch/bridge = L2 (MAC), router = L3 (IP), gateway = L4+. A switch forwards selectively; a hub broadcasts.

### Q203
- chapter: 5
- topic: Network devices
- question: A router operates at the:
- options:
  - A) Network layer
  - B) Physical layer
  - C) Transport layer
  - D) Data link layer
- answer: A
- reasoning: A router operates at the Network layer (Layer 3), forwarding packets between networks using IP addresses and a routing table.
- tip: Switch = within a LAN, MAC addresses, L2. Router = between networks, IP addresses, L3. Home routers also do NAT.

### Q204
- chapter: 5
- topic: Data link layer
- question: Framing, error control, and flow control are functions of the:
- options:
  - A) Session layer
  - B) Network layer
  - C) Data link layer
  - D) Physical layer
- answer: C
- reasoning: The Data Link layer handles framing (grouping bits into frames), error detection (CRC), flow control, and MAC addressing for delivery within a LAN.
- tip: Data Link layer = framing + error + flow + MAC. Sublayers: LLC (flow/error) and MAC (channel access). Protocols: Ethernet, Wi-Fi, PPP.

### Q205
- chapter: 5
- topic: Multiple access
- question: CSMA/CD is used in:
- options:
  - A) Classic wired Ethernet
  - B) Token Ring
  - C) Wi-Fi
  - D) FDDI
- answer: A
- reasoning: CSMA/CD (Collision Detection) is used in wired Ethernet — devices listen, transmit if idle, and detect/recover from collisions. Wi-Fi uses CSMA/CA (Avoidance) because wireless can't reliably detect collisions while transmitting.
- tip: Wired Ethernet = CSMA/CD (detect collisions). Wi-Fi = CSMA/CA (avoid collisions, uses RTS/CTS).

### Q206
- chapter: 5
- topic: IP addressing
- question: The IPv4 address 192.168.1.1 belongs to which class?
- options:
  - A) Class B
  - B) Class D
  - C) Class C
  - D) Class A
- answer: C
- reasoning: The first octet 192 falls in the 192–223 range, which is Class C. (192.168.x.x is also a private range.)
- tip: Classes by first octet: A 1-126, B 128-191, C 192-223, D 224-239 (multicast), E 240-255. Private: 10.x, 172.16-31.x, 192.168.x.

### Q207
- chapter: 5
- topic: Subnetting
- question: How many usable host addresses are in a /28 subnet?
- options:
  - A) 32
  - B) 14
  - C) 30
  - D) 16
- answer: B
- reasoning: /28 leaves 4 host bits → 2⁴ = 16 addresses; subtracting the network and broadcast addresses gives 14 usable hosts.
- tip: Usable hosts = 2^(host bits) − 2. /24→254, /25→126, /26→62, /27→30, /28→14, /29→6, /30→2.

### Q208
- chapter: 5
- topic: IPv6
- question: An IPv6 address is how many bits long?
- options:
  - A) 64
  - B) 256
  - C) 128
  - D) 32
- answer: C
- reasoning: IPv6 addresses are 128 bits (vs 32 bits for IPv4), written as 8 groups of 4 hex digits, providing a vast address space.
- tip: IPv4 = 32 bits, IPv6 = 128 bits. IPv6 has no broadcast (uses multicast), built-in IPSec, and "::" compresses zero groups.

### Q209
- chapter: 5
- topic: Transport protocols
- question: Which transport protocol is connection-oriented and reliable?
- options:
  - A) UDP
  - B) TCP
  - C) ICMP
  - D) IP
- answer: B
- reasoning: TCP is connection-oriented (3-way handshake) and reliable (acknowledgments, ordering, retransmission). UDP is connectionless and unreliable but faster.
- tip: TCP: reliable, ordered, slower (web, email, FTP, SSH). UDP: unreliable, fast (DNS, VoIP, streaming, gaming).

### Q210
- chapter: 5
- topic: Port numbers
- question: The default ports for HTTP and HTTPS are:
- options:
  - A) 53 and 67
  - B) 80 and 443
  - C) 21 and 22
  - D) 25 and 110
- answer: B
- reasoning: HTTP uses port 80 and HTTPS uses port 443. FTP=20/21, SSH=22, SMTP=25, DNS=53, POP3=110.
- tip: Ports: FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67/68, HTTP 80, POP3 110, HTTPS 443, RDP 3389.

### Q211
- chapter: 5
- topic: DNS
- question: DNS primarily translates:
- options:
  - A) MAC to IP
  - B) Ports to sockets
  - C) Domain names to IP addresses
  - D) IP to MAC
- answer: C
- reasoning: DNS (Domain Name System) translates human-readable domain names into IP addresses, operating mainly on UDP port 53. ARP handles IP-to-MAC.
- tip: DNS = name → IP (port 53). ARP = IP → MAC. DHCP = auto-assign IP config. RARP = MAC → IP (legacy).

### Q212
- chapter: 5
- topic: Cryptography
- question: In public-key cryptography, a message encrypted with the receiver's public key is decrypted with the:
- options:
  - A) Shared key
  - B) Receiver's public key
  - C) Receiver's private key
  - D) Sender's private key
- answer: C
- reasoning: What is encrypted with a public key can only be decrypted with the matching private key, so only the receiver (holder of the private key) can decrypt it.
- tip: Confidentiality: encrypt with receiver's PUBLIC, decrypt with receiver's PRIVATE. Signature: sign with sender's PRIVATE, verify with sender's PUBLIC.

### Q213
- chapter: 5
- topic: Digital signatures
- question: A digital signature provides:
- options:
  - A) Authentication, integrity, and non-repudiation
  - B) Confidentiality only
  - C) Speed
  - D) Compression
- answer: A
- reasoning: A digital signature (signing a hash with the private key) provides authentication (who sent it), integrity (not altered), and non-repudiation (sender can't deny it) — but not confidentiality.
- tip: Digital signature = authentication + integrity + non-repudiation (NOT confidentiality). Security goals: CIA + non-repudiation.

### Q214
- chapter: 5
- topic: Firewalls
- question: A firewall is mainly used to:
- options:
  - A) Assign IP addresses
  - B) Filter traffic based on security rules
  - C) Speed up the network
  - D) Encrypt emails
- answer: B
- reasoning: A firewall monitors and filters incoming/outgoing traffic by security rules (IP, port, protocol), forming a barrier between trusted and untrusted networks.
- tip: Firewall = rule-based traffic filtering. IDS = detects/alerts. IPS = detects + blocks. VPN = encrypts remote access. Proxy = intermediary.

### Q215
- chapter: 5
- topic: TCP handshake
- question: The TCP three-way handshake sequence is:
- options:
  - A) ACK, SYN, ACK
  - B) SYN, ACK, FIN
  - C) SYN, SYN-ACK, ACK
  - D) FIN, ACK, SYN
- answer: C
- reasoning: TCP opens a connection with SYN (client), SYN-ACK (server), then ACK (client), synchronizing sequence numbers before data transfer.
- tip: TCP open: SYN → SYN-ACK → ACK (3 steps). TCP close: FIN → ACK → FIN → ACK (4 steps).

### Q216
- chapter: 5
- topic: Address resolution
- question: Which protocol finds the MAC address for a known IP address?
- options:
  - A) DHCP
  - B) DNS
  - C) ARP
  - D) RARP
- answer: C
- reasoning: ARP (Address Resolution Protocol) maps a known IP address to its MAC address within a LAN by broadcasting a request. RARP does the reverse.
- tip: ARP = IP → MAC (forward, common). RARP = MAC → IP (reverse, legacy). DNS = name → IP. Remember the direction.

### Q217
- chapter: 5
- topic: Network layer
- question: Which device or protocol provides Network Address Translation (NAT)?
- options:
  - A) Repeater
  - B) Hub
  - C) Router
  - D) Switch
- answer: C
- reasoning: NAT, typically performed by a router, maps private internal IP addresses to one or more public IP addresses, conserving public addresses and adding a layer of isolation.
- tip: NAT (on routers): private IPs ↔ public IP. Conserves IPv4 addresses, hides internal hosts. Why home devices share one public IP.

### Q218
- chapter: 5
- topic: Routing
- question: Which routing protocol uses the Dijkstra shortest-path algorithm?
- options:
  - A) RIP
  - B) BGP
  - C) ARP
  - D) OSPF
- answer: D
- reasoning: OSPF (Open Shortest Path First) is a link-state protocol that uses Dijkstra's algorithm to compute shortest paths. RIP is a distance-vector protocol using hop count.
- tip: OSPF = link-state, Dijkstra, fast convergence. RIP = distance-vector, hop count, max 15 hops. BGP = path-vector, between ISPs (the internet's backbone).

### Q219
- chapter: 5
- topic: Symmetric cryptography
- question: In symmetric encryption, the same key is used for:
- options:
  - A) Only hashing
  - B) Both encryption and decryption
  - C) Only encryption
  - D) Only signing
- answer: B
- reasoning: Symmetric encryption (AES, DES) uses a single shared key for both encryption and decryption — fast but with a key-distribution challenge. Asymmetric uses a public/private key pair.
- tip: Symmetric: one shared key, fast (AES, DES) — key distribution is the hard part. Asymmetric: key pair, slow (RSA) — solves key distribution.

### Q220
- chapter: 5
- topic: Application layer
- question: SMTP is used for:
- options:
  - A) File transfer
  - B) Sending/relaying email between servers
  - C) Receiving email to a client
  - D) Web browsing
- answer: B
- reasoning: SMTP (port 25) sends and relays email between servers. POP3 (110) and IMAP (143) retrieve email from a server to a client.
- tip: Email: SMTP = send (port 25), POP3 = download (110), IMAP = sync (143). SMTP pushes; POP3/IMAP pull. Don't confuse SMTP with SNMP.

### Q221
- chapter: 5
- topic: MAC address
- question: A MAC address is how many bits long?
- options:
  - A) 32
  - B) 64
  - C) 128
  - D) 48
- answer: D
- reasoning: A MAC address is 48 bits (6 bytes, 12 hex digits). The first 3 bytes identify the manufacturer (OUI); the last 3 are device-specific. It is a Layer 2 physical address.
- tip: MAC = 48 bits (12 hex digits), Layer 2, hardware address. IP = logical (L3). MAC is burned into the NIC.

### Q222
- chapter: 5
- topic: DHCP
- question: Which protocol automatically assigns IP addresses to hosts?
- options:
  - A) DNS
  - B) ICMP
  - C) DHCP
  - D) ARP
- answer: C
- reasoning: DHCP (Dynamic Host Configuration Protocol) automatically assigns IP addresses, subnet masks, gateways and DNS servers using the DORA process, on ports 67/68.
- tip: DHCP = auto IP assignment (ports 67/68). DORA: Discover → Offer → Request → Acknowledge. Leases IPs for a period.

### Q223
- chapter: 5
- topic: ICMP
- question: The ping utility uses which protocol?
- options:
  - A) ICMP
  - B) SSH
  - C) Telnet
  - D) FTP
- answer: A
- reasoning: ping uses ICMP (Internet Control Message Protocol) echo request/reply messages to test reachability and measure round-trip time. traceroute also relies on ICMP.
- tip: ICMP = diagnostics/error reporting (Layer 3). ping uses ICMP echo. traceroute uses ICMP/UDP with increasing TTL. Many firewalls block ICMP.

### Q224
- chapter: 5
- topic: Subnet masks
- question: The subnet mask 255.255.255.0 corresponds to which CIDR notation?
- options:
  - A) /28
  - B) /24
  - C) /30
  - D) /16
- answer: B
- reasoning: 255.255.255.0 has 24 set bits (three full octets), which is /24, giving 254 usable hosts — the default mask for Class C.
- tip: Mask → CIDR: 255.0.0.0=/8, 255.255.0.0=/16, 255.255.255.0=/24. Last octet: 128=/25, 192=/26, 224=/27, 240=/28.

### Q225
- chapter: 5
- topic: Transport layer
- question: A port number is used to identify:
- options:
  - A) A specific application/process on a host
  - B) A physical network card
  - C) A subnet
  - D) A MAC address
- answer: A
- reasoning: A port number identifies a specific application or process on a host, allowing multiple services to run on one IP address. An IP+port together form a socket.
- tip: IP = which host; port = which application on that host. IP + port = a socket. Well-known ports: 0-1023. Ports enable multiplexing.

### Q226
- chapter: 5
- topic: Hashing
- question: Which is a cryptographic hash function used for integrity?
- options:
  - A) AES
  - B) RSA
  - C) SHA-256
  - D) DES
- answer: C
- reasoning: SHA-256 is a cryptographic hash producing a fixed 256-bit digest, used for integrity checks and (with salting) password storage. AES/DES are symmetric ciphers; RSA is asymmetric.
- tip: Hash (SHA-256, SHA-3): one-way, fixed output, for integrity/passwords. Encryption (AES, RSA): two-way. Hash ≠ encryption. MD5 is broken.

### Q227
- chapter: 5
- topic: Multicast
- question: Which IPv4 class is reserved for multicast?
- options:
  - A) Class B
  - B) Class C
  - C) Class A
  - D) Class D
- answer: D
- reasoning: Class D (224.0.0.0–239.255.255.255) is reserved for multicast (one-to-many delivery). Class E (240–255) is reserved/experimental.
- tip: Class D = multicast (224-239). Class E = reserved (240-255). 127.x = loopback. Classes A/B/C are normal unicast.

### Q228
- chapter: 5
- topic: VPN
- question: A VPN primarily provides:
- options:
  - A) DNS resolution
  - B) A secure encrypted tunnel over a public network
  - C) Faster internet
  - D) More IP addresses
- answer: B
- reasoning: A VPN (Virtual Private Network) creates a secure, encrypted tunnel over a public network (the internet), allowing private and protected remote communication. IPSec is a common VPN protocol.
- tip: VPN = encrypted tunnel over a public network (secure remote access). Uses IPSec or SSL/TLS. Hides traffic from eavesdroppers.

### Q229
- chapter: 5
- topic: Transport layer
- question: Which protocol is connectionless and used by DNS queries and video streaming?
- options:
  - A) TCP
  - B) FTP
  - C) SMTP
  - D) UDP
- answer: D
- reasoning: UDP is connectionless and low-overhead, making it ideal for DNS lookups, video/audio streaming, VoIP and gaming, where speed matters more than guaranteed delivery.
- tip: UDP: connectionless, fast, no guarantee (DNS, streaming, VoIP, games). TCP: connection-oriented, reliable (web, email, file transfer).

### Q230
- chapter: 5
- topic: Network topology
- question: In which topology does every device connect to a central hub or switch?
- options:
  - A) Bus
  - B) Ring
  - C) Star
  - D) Mesh
- answer: C
- reasoning: In a star topology every device connects to a central hub/switch; failure of one link affects only that device, but the central node is a single point of failure. It is the most common LAN topology.
- tip: Star: central hub (common, easy to manage, central point of failure). Bus: shared backbone. Ring: loop. Mesh: every-to-every (robust, costly).

### Q231
- chapter: 5
- topic: Error detection
- question: CRC (Cyclic Redundancy Check) is used for:
- options:
  - A) Encryption
  - B) Error detection
  - C) Routing
  - D) Compression
- answer: B
- reasoning: CRC is an error-detection method that appends a checksum computed by polynomial division; the receiver recomputes it to detect transmission errors. It operates at the Data Link layer.
- tip: CRC = error detection (polynomial division, Data Link layer). Detects errors but doesn't correct them. Hamming code can detect AND correct.

### Q232
- chapter: 5
- topic: TCP/IP model
- question: The TCP/IP model has how many layers?
- options:
  - A) 4
  - B) 5
  - C) 7
  - D) 6
- answer: A
- reasoning: The TCP/IP model has 4 layers: Application, Transport, Internet, and Network Access (Link). It maps onto the 7-layer OSI model.
- tip: TCP/IP (4): Application, Transport, Internet, Network Access. Maps to OSI 7. IP lives at Internet (= OSI Network) layer.

### Q233
- chapter: 5
- topic: SSL/TLS
- question: SSL/TLS is used to secure:
- options:
  - A) Email storage only
  - B) RAM
  - C) Web connections (HTTPS)
  - D) Disk drives
- answer: C
- reasoning: SSL/TLS encrypts connections between client and server, securing HTTPS, secure email and other protocols. It uses asymmetric crypto to exchange a symmetric session key, then symmetric encryption for data.
- tip: SSL/TLS secures HTTPS (port 443). Hybrid: asymmetric to exchange a session key, then fast symmetric encryption. The padlock in browsers.

### Q234
- chapter: 5
- topic: Switching
- question: In packet switching, data is:
- options:
  - A) Sent without addressing
  - B) Never reassembled
  - C) Sent as one continuous stream over a dedicated path
  - D) Broken into packets routed independently
- answer: D
- reasoning: In packet switching, data is split into packets that are routed independently (possibly via different paths) and reassembled at the destination — efficient and resilient. Circuit switching uses a dedicated path (like old telephones).
- tip: Packet switching: independent packets, shared links, efficient (the internet). Circuit switching: dedicated path reserved (traditional phone calls).

### Q235
- chapter: 5
- topic: Security attacks
- question: A DoS (Denial of Service) attack aims to:
- options:
  - A) Make a service unavailable by overwhelming it
  - B) Read private email
  - C) Steal passwords
  - D) Encrypt files for ransom
- answer: A
- reasoning: A DoS attack floods a target with traffic or requests to exhaust its resources and make it unavailable to legitimate users. A DDoS uses many distributed sources.
- tip: DoS: overwhelm a service (availability attack). DDoS: distributed (many sources). Mitigation: rate limiting, firewalls, CDNs, traffic filtering.

### Q236
- chapter: 5
- topic: ARP
- question: ARP operates within:
- options:
  - A) Only wireless networks
  - B) Only the transport layer
  - C) A single local network (broadcast domain)
  - D) The entire internet
- answer: C
- reasoning: ARP works within a single local network (broadcast domain) because it relies on broadcasting requests; routers do not forward ARP broadcasts between networks.
- tip: ARP works within one LAN (broadcast domain only). To reach another network, traffic goes via the default gateway (router), not ARP across networks.

### Q237
- chapter: 5
- topic: Flow control
- question: TCP flow control is primarily achieved using:
- options:
  - A) A sliding window
  - B) Encryption
  - C) Routing tables
  - D) Hashing
- answer: A
- reasoning: TCP uses a sliding window mechanism (the receiver advertises a window size) to control how much data the sender transmits before waiting for acknowledgment, preventing receiver overload.
- tip: TCP flow control = sliding window (receiver-advertised). Congestion control = slow start, AIMD (network-driven). Different goals: receiver vs network.

### Q238
- chapter: 5
- topic: Wireless security
- question: WEP, WPA, and WPA2 are standards for:
- options:
  - A) Routing
  - B) Wireless LAN security
  - C) Email encryption
  - D) Wired Ethernet speed
- answer: B
- reasoning: WEP, WPA and WPA2 are wireless LAN security protocols. WEP is obsolete and insecure; WPA2 (AES-based) is the modern standard, with WPA3 newer still.
- tip: Wi-Fi security: WEP (broken, avoid) → WPA → WPA2 (AES, standard) → WPA3 (newest). Use WPA2/WPA3 with strong passwords.

### Q239
- chapter: 5
- topic: Network layer protocols
- question: ICMP, IP, and ARP operate primarily at which layer?
- options:
  - A) Network/Internet
  - B) Application
  - C) Physical
  - D) Transport
- answer: A
- reasoning: IP and ICMP operate at the Network/Internet layer (Layer 3); ARP bridges Layer 2 and 3 but is generally grouped at the network layer. They handle logical addressing, routing and diagnostics.
- tip: Network layer (L3): IP (addressing/routing), ICMP (diagnostics), ARP (IP↔MAC). Transport (L4): TCP, UDP. Application (L7): HTTP, DNS, FTP.

### Q240
- chapter: 5
- topic: Encryption concepts
- question: Converting plaintext into unreadable ciphertext is called:
- options:
  - A) Encryption
  - B) Compression
  - C) Decryption
  - D) Hashing
- answer: A
- reasoning: Encryption transforms readable plaintext into unreadable ciphertext using a key and algorithm. Decryption reverses it. Hashing is one-way; compression reduces size.
- tip: Encryption: plaintext → ciphertext (reversible with key). Decryption reverses it. Hashing: one-way (not reversible). Don't confuse encryption with hashing.

### Q241
- chapter: 5
- topic: RSA
- question: The RSA algorithm is an example of:
- options:
  - A) Asymmetric (public-key) encryption
  - B) A routing protocol
  - C) Symmetric encryption
  - D) A hash function
- answer: A
- reasoning: RSA is an asymmetric (public-key) algorithm using a public/private key pair, based on the difficulty of factoring large numbers. It is used for encryption and digital signatures.
- tip: RSA = asymmetric (public/private keys), based on factoring large primes. Used for key exchange and signatures. AES/DES are symmetric.

### Q242
- chapter: 5
- topic: Broadcast vs unicast
- question: Sending data from one source to all hosts on a network is called:
- options:
  - A) Multicast
  - B) Unicast
  - C) Anycast
  - D) Broadcast
- answer: D
- reasoning: Broadcast sends data to all hosts on a network segment. Unicast is one-to-one, multicast is one-to-a-group, and anycast is one-to-nearest.
- tip: Unicast = one-to-one. Broadcast = one-to-all. Multicast = one-to-group. Anycast = one-to-nearest. IPv6 dropped broadcast (uses multicast).

### Q243
- chapter: 5
- topic: Congestion control
- question: TCP's "slow start" is a mechanism for:
- options:
  - A) Congestion control
  - B) Encryption
  - C) Flow control
  - D) Error detection
- answer: A
- reasoning: Slow start is a TCP congestion-control mechanism that begins with a small congestion window and grows it exponentially until a threshold or loss occurs, probing available network capacity.
- tip: TCP congestion control: slow start (exponential growth), then congestion avoidance (linear, AIMD). Triggered by packet loss. Distinct from flow control.

### Q244
- chapter: 5
- topic: Application protocols
- question: FTP uses which ports?
- options:
  - A) 20 and 21
  - B) 22 and 23
  - C) 80 and 443
  - D) 25 and 110
- answer: A
- reasoning: FTP uses port 21 for control commands and port 20 for data transfer. SSH/SFTP uses 22.
- tip: FTP: 21 (control) + 20 (data). SSH/SFTP: 22 (secure). Telnet: 23 (insecure). FTP sends credentials in plaintext — use SFTP/FTPS.

### Q245
- chapter: 5
- topic: Bandwidth vs latency
- question: Latency in a network refers to:
- options:
  - A) The number of devices
  - B) The amount of data per second
  - C) The delay for data to travel from source to destination
  - D) The cable length only
- answer: C
- reasoning: Latency is the time delay for data to travel from source to destination, while bandwidth is the data rate (capacity). Low latency and high bandwidth are both desirable but distinct.
- tip: Latency = delay (ms). Bandwidth = capacity/rate (Mbps). A high-bandwidth link can still have high latency (e.g., satellite). Different metrics.

### Q246
- chapter: 5
- topic: Network security
- question: Phishing is an attack that:
- options:
  - A) Intercepts radio signals
  - B) Cracks encryption keys
  - C) Tricks users into revealing sensitive information
  - D) Floods a server with traffic
- answer: C
- reasoning: Phishing uses fraudulent messages (often emails posing as trusted entities) to trick users into revealing passwords, card numbers or other sensitive data. It is a social-engineering attack.
- tip: Phishing = social engineering to steal credentials (fake emails/sites). Defenses: user awareness, email filtering, MFA. Spear phishing targets specific individuals.

### Q247
- chapter: 5
- topic: NAT
- question: Network Address Translation (NAT) helps mainly by:
- options:
  - A) Speeding up routing
  - B) Allowing many private hosts to share public IP addresses
  - C) Resolving domain names
  - D) Encrypting traffic
- answer: B
- reasoning: NAT lets many devices with private IP addresses share one or a few public IP addresses, conserving the limited IPv4 address space and hiding internal hosts.
- tip: NAT: many private IPs → few public IPs (conserves IPv4, adds isolation). Done by routers. PAT (NAT overload) maps via port numbers.

### Q248
- chapter: 5
- topic: OSI layers
- question: Encryption, compression, and data formatting are functions of the:
- options:
  - A) Presentation layer
  - B) Transport layer
  - C) Session layer
  - D) Network layer
- answer: A
- reasoning: The Presentation layer (Layer 6) handles data translation, encryption/decryption, compression and formatting so the application layer can interpret the data correctly.
- tip: Presentation layer (L6): encryption, compression, formatting/encoding. Session layer (L5): manages sessions/dialog. Application (L7): user-facing protocols.

### Q249
- chapter: 5
- topic: Man-in-the-middle
- question: A man-in-the-middle attack involves an attacker who:
- options:
  - A) Guesses passwords
  - B) Physically steals a device
  - C) Floods the network
  - D) Secretly intercepts and possibly alters communication between two parties
- answer: D
- reasoning: In a man-in-the-middle (MITM) attack the attacker secretly positions themselves between two communicating parties to intercept, read, or alter their messages. Strong encryption (TLS) and certificate validation defend against it.
- tip: MITM: attacker intercepts/alters traffic between two parties. Defenses: TLS/HTTPS, certificate validation, VPNs. Often paired with ARP/DNS spoofing.

### Q250
- chapter: 5
- topic: Routing algorithms
- question: Distance-vector routing protocols share routing information by:
- options:
  - A) Telling neighbors the distance (cost) to each destination
  - B) Encrypting routes
  - C) Using DNS
  - D) Broadcasting the entire network map
- answer: A
- reasoning: Distance-vector protocols (like RIP) periodically tell their neighbors the distance/cost to each destination; routers build tables from neighbors' reports. Link-state protocols instead share a full topology map.
- tip: Distance-vector (RIP): share distances with neighbors ("routing by rumor", slow convergence, count-to-infinity). Link-state (OSPF): full topology map, Dijkstra, faster.

# CHAPTER 6 — Theory of Computation & Computer Graphics (50)

### Q251
- chapter: 6
- topic: Finite automata
- question: In a DFA, for each state and input symbol there is:
- options:
  - A) Exactly one transition
  - B) Multiple transitions
  - C) No transition
  - D) Epsilon transitions
- answer: A
- reasoning: A DFA (Deterministic Finite Automaton) has exactly one defined transition for each state-symbol pair — that is what "deterministic" means. An NFA may have zero, one, many, or epsilon transitions.
- tip: DFA: exactly one transition per (state, symbol), no epsilon. NFA: 0/1/many/epsilon. Both accept regular languages (equal power).

### Q252
- chapter: 6
- topic: Language classes
- question: The language accepted by a finite automaton is:
- options:
  - A) Context-free
  - B) Context-sensitive
  - C) Regular
  - D) Recursive
- answer: C
- reasoning: Finite automata (DFA/NFA) accept exactly the regular languages — the lowest, least powerful class in the Chomsky hierarchy, with no counting ability.
- tip: Finite automaton ↔ regular language ↔ regular expression (all equivalent). Regular languages can't count unboundedly (no aⁿbⁿ).

### Q253
- chapter: 6
- topic: Regular languages
- question: Which of the following is NOT a regular language?
- options:
  - A) a*b*
  - B) (a|b)*
  - C) ab*
  - D) { aⁿbⁿ : n ≥ 0 }
- answer: D
- reasoning: { aⁿbⁿ } requires matching counts of a's and b's, which needs unbounded memory (a stack); finite automata can't count, so it is context-free, not regular. The others are describable by regular expressions.
- tip: { aⁿbⁿ } = classic non-regular (context-free) language. Anything a regex can describe (a*b*, (a|b)*) is regular.

### Q254
- chapter: 6
- topic: Pushdown automata
- question: A pushdown automaton (PDA) adds which data structure to a finite automaton?
- options:
  - A) Stack
  - B) Queue
  - C) Tree
  - D) Tape
- answer: A
- reasoning: A PDA adds a stack to a finite automaton, giving it memory to match nested structures, so it recognizes context-free languages (e.g., balanced parentheses, aⁿbⁿ).
- tip: PDA = finite automaton + stack → context-free languages. Stack matches/nests (push on 'a', pop on 'b'). Turing machine = + infinite tape.

### Q255
- chapter: 6
- topic: Decidability
- question: The halting problem is:
- options:
  - A) Undecidable
  - B) Regular
  - C) Context-free
  - D) Decidable
- answer: A
- reasoning: Turing proved the halting problem (will a program halt on a given input?) is undecidable — no algorithm can solve it for all programs. It is the foundational undecidable problem.
- tip: Halting problem = undecidable (Turing, via diagonalization). Implication: no perfect bug/malware detector can exist for all programs.

### Q256
- chapter: 6
- topic: Equivalence
- question: Regular expressions and finite automata are:
- options:
  - A) Equivalent in power
  - B) Different in power
  - C) DFA is weaker than regex
  - D) NFA is more powerful
- answer: A
- reasoning: By Kleene's theorem, regular expressions, DFAs and NFAs are all equivalent in expressive power — they all describe exactly the regular languages.
- tip: Kleene's theorem: regex ≡ DFA ≡ NFA. You can convert any one to the others. This is why regex engines are state machines.

### Q257
- chapter: 6
- topic: Chomsky hierarchy
- question: In the Chomsky hierarchy, context-free grammars are:
- options:
  - A) Type-3
  - B) Type-2
  - C) Type-0
  - D) Type-1
- answer: B
- reasoning: Context-free grammars are Type-2, recognized by pushdown automata. Type-0 = unrestricted (Turing), Type-1 = context-sensitive (LBA), Type-3 = regular (finite automata).
- tip: Chomsky: Type-0 (TM), Type-1 (context-sensitive/LBA), Type-2 (context-free/PDA), Type-3 (regular/FA). Lower number = more powerful.

### Q258
- chapter: 6
- topic: Line drawing
- question: The DDA algorithm is used for:
- options:
  - A) Line drawing
  - B) Hidden surface removal
  - C) Shading
  - D) Circle filling
- answer: A
- reasoning: DDA (Digital Differential Analyzer) is a line-drawing algorithm that increments along one axis and computes the other using the slope, using floating-point arithmetic.
- tip: Line drawing: DDA (floating-point, simple) and Bresenham (integer, faster). Circle: midpoint circle algorithm. Fill: scanline/flood fill.

### Q259
- chapter: 6
- topic: Line drawing
- question: Bresenham's line algorithm is preferred over DDA because it uses:
- options:
  - A) Floating-point arithmetic
  - B) Trigonometry
  - C) Only integer arithmetic
  - D) Matrix inversion
- answer: C
- reasoning: Bresenham's algorithm uses only integer addition/subtraction (and shifts), making it faster and free of rounding error, unlike DDA's slower floating-point accumulation.
- tip: Bresenham = integer-only, fast, accurate (no float drift). Fits raster pixel grids perfectly. Extends to the midpoint circle algorithm.

### Q260
- chapter: 6
- topic: 2D transformations
- question: Which 2D transformation is NOT a rigid-body transformation?
- options:
  - A) Rotation
  - B) Reflection
  - C) Translation
  - D) Scaling
- answer: D
- reasoning: Scaling changes an object's size, so it is not rigid-body. Translation, rotation and reflection all preserve shape and size (rigid-body transformations).
- tip: Rigid-body (preserve size+shape): translation, rotation, reflection. NOT rigid: scaling (size), shearing (shape).

### Q261
- chapter: 6
- topic: Line clipping
- question: The Cohen-Sutherland algorithm is used for:
- options:
  - A) Polygon filling
  - B) Line clipping
  - C) Projection
  - D) Rotation
- answer: B
- reasoning: Cohen-Sutherland clips lines against a rectangular window using 4-bit region codes (outcodes) for endpoints, quickly accepting, rejecting, or subdividing lines.
- tip: Cohen-Sutherland = line clipping (4-bit outcodes). Liang-Barsky = faster parametric line clipping. Sutherland-Hodgman = polygon clipping.

### Q262
- chapter: 6
- topic: Projection
- question: In perspective projection, parallel lines:
- options:
  - A) Converge to a vanishing point
  - B) Diverge
  - C) Remain parallel
  - D) Disappear
- answer: A
- reasoning: In perspective projection, parallel lines appear to converge at a vanishing point (like railroad tracks), mimicking human vision. Orthographic projection keeps parallel lines parallel.
- tip: Perspective: parallel lines converge, distant objects smaller (realistic). Orthographic: parallel lines stay parallel (engineering/CAD).

### Q263
- chapter: 6
- topic: Pumping lemma
- question: The pumping lemma is primarily used to prove a language is:
- options:
  - A) NOT regular
  - B) Regular
  - C) Decidable
  - D) Finite
- answer: A
- reasoning: The pumping lemma states a property all regular languages satisfy; it is used by contradiction to prove a language is NOT regular. It cannot prove a language IS regular.
- tip: Pumping lemma → prove NOT regular (by contradiction). There's also a CFL pumping lemma (prove not context-free). Classic: aⁿbⁿ not regular.

### Q264
- chapter: 6
- topic: Turing machine
- question: A Turing machine differs from a finite automaton because it has:
- options:
  - A) An infinite read/write tape
  - B) No input
  - C) Fewer states
  - D) Only a binary alphabet
- answer: A
- reasoning: A Turing machine has an infinite tape it can read AND write, with a head moving both directions, giving unbounded memory — the most powerful computational model.
- tip: Power: FA (no memory) < PDA (stack) < Turing machine (infinite read/write tape). A 2-stack PDA equals a Turing machine.

### Q265
- chapter: 6
- topic: NFA to DFA
- question: Converting an NFA to a DFA uses which method?
- options:
  - A) Dijkstra's algorithm
  - B) Pumping lemma
  - C) Backtracking
  - D) Subset (powerset) construction
- answer: D
- reasoning: Subset (powerset) construction converts an NFA to an equivalent DFA, where each DFA state corresponds to a set of NFA states. The DFA may have up to 2ⁿ states.
- tip: NFA → DFA: subset construction (each DFA state = a set of NFA states). Equivalent language, possibly exponential state blow-up.

### Q266
- chapter: 6
- topic: Grammars
- question: A grammar is ambiguous if a string has:
- options:
  - A) Two or more distinct parse trees
  - B) Only one rule
  - C) Left recursion
  - D) No derivation
- answer: A
- reasoning: A grammar is ambiguous if at least one string has two or more distinct parse trees (or leftmost derivations), which is problematic for deterministic parsing.
- tip: Ambiguous grammar = a string with ≥2 parse trees. Problem for compilers. Classic: the "dangling else", unparenthesized arithmetic. Fix with precedence rules.

### Q267
- chapter: 6
- topic: Hidden surface removal
- question: The Z-buffer algorithm is used for:
- options:
  - A) Line clipping
  - B) Hidden surface removal
  - C) Translation
  - D) Color filling
- answer: B
- reasoning: The Z-buffer (depth buffer) algorithm removes hidden surfaces by storing each pixel's depth and drawing a surface pixel only if it is closer than what is already there. It is simple and used in GPUs.
- tip: Z-buffer = hidden surface removal via per-pixel depth (closest wins). Painter's algorithm sorts back-to-front. Z-buffer is the GPU standard.

### Q268
- chapter: 6
- topic: Computational complexity
- question: A problem in class P can be:
- options:
  - A) Never solved
  - B) Solved in polynomial time
  - C) Verified in polynomial time only
  - D) Solved only by humans
- answer: B
- reasoning: Class P contains problems solvable in polynomial time by a deterministic algorithm. Class NP contains problems whose solutions can be verified in polynomial time.
- tip: P = solvable in poly time. NP = verifiable in poly time. NP-complete = hardest in NP. P = NP? is an open Millennium Prize problem.

### Q269
- chapter: 6
- topic: Display technology
- question: In a raster-scan display, the image is stored in:
- options:
  - A) A frame buffer (refresh buffer)
  - B) The CPU registers
  - C) A hard disk only
  - D) A stack
- answer: A
- reasoning: A raster-scan display stores the image as a grid of pixel intensity values in a frame (refresh) buffer, which is scanned line by line to refresh the screen.
- tip: Raster scan: pixel grid in a frame buffer, scanned line by line (TVs, monitors). Vector/random scan: draws lines directly (old oscilloscopes/CRTs).

### Q270
- chapter: 6
- topic: 2D transformations
- question: In 2D graphics, homogeneous coordinates are used to represent translation as a:
- options:
  - A) Subtraction
  - B) Matrix multiplication
  - C) Logarithm
  - D) Division
- answer: B
- reasoning: Homogeneous coordinates add a third coordinate so that translation (normally addition) becomes a matrix multiplication, allowing all transformations to be composed by multiplying 3×3 matrices.
- tip: Homogeneous coordinates: represent 2D points as (x, y, 1) so translation becomes matrix multiplication. Lets you compose transforms by multiplying matrices.

### Q271
- chapter: 6
- topic: Context-free languages
- question: The language { aⁿbⁿcⁿ : n ≥ 1 } is:
- options:
  - A) Context-free
  - B) Context-sensitive (not context-free)
  - C) Regular
  - D) Finite
- answer: B
- reasoning: { aⁿbⁿcⁿ } requires matching three counts simultaneously, which a single stack (PDA) cannot do, so it is context-sensitive, not context-free. ({ aⁿbⁿ } with two counts is context-free.)
- tip: aⁿbⁿ = context-free (one match). aⁿbⁿcⁿ = context-sensitive (two simultaneous matches, beyond a PDA). More matches → higher class.

### Q272
- chapter: 6
- topic: Minimization
- question: DFA minimization produces:
- options:
  - A) An NFA
  - B) The unique smallest equivalent DFA
  - C) A regular expression
  - D) A larger DFA
- answer: B
- reasoning: DFA minimization merges equivalent states to produce the unique smallest DFA accepting the same language, using algorithms like partition refinement (Hopcroft's).
- tip: DFA minimization → unique smallest equivalent DFA (merge indistinguishable states). Two DFAs are equivalent if they accept the same language.

### Q273
- chapter: 6
- topic: Anti-aliasing
- question: Aliasing (jagged edges) in raster graphics is reduced by:
- options:
  - A) Anti-aliasing
  - B) Projection
  - C) Clipping
  - D) Translation
- answer: A
- reasoning: Anti-aliasing smooths the jagged "staircase" appearance of edges, e.g., by varying pixel intensity at boundaries (supersampling). Aliasing arises from sampling a continuous image onto a discrete pixel grid.
- tip: Anti-aliasing = smooth jagged edges (supersampling, MSAA, FXAA). Aliasing comes from low sampling resolution. Higher resolution also reduces it.

### Q274
- chapter: 6
- topic: Turing thesis
- question: The Church-Turing thesis states that:
- options:
  - A) P equals NP
  - B) All problems are solvable
  - C) Turing machines are slow
  - D) Anything computable can be computed by a Turing machine
- answer: D
- reasoning: The Church-Turing thesis asserts that any function that can be effectively computed can be computed by a Turing machine — defining the limits of mechanical computation.
- tip: Church-Turing thesis: Turing machines capture all that is computable. It's a thesis (widely accepted), not a provable theorem. Underlies all of CS.

### Q275
- chapter: 6
- topic: Regular expressions
- question: The regular expression a* matches:
- options:
  - A) Zero or more 'a' characters
  - B) Exactly one 'a'
  - C) No characters at all
  - D) One or more 'a' characters
- answer: A
- reasoning: The Kleene star (*) means zero or more repetitions, so a* matches the empty string and any number of a's. The plus (+) means one or more.
- tip: Regex: * = zero or more, + = one or more, ? = zero or one. a* includes the empty string; a+ requires at least one 'a'.

### Q276
- chapter: 6
- topic: Projection types
- question: In orthographic projection, objects farther from the viewer appear:
- options:
  - A) Smaller
  - B) Larger
  - C) Inverted
  - D) The same size
- answer: D
- reasoning: In orthographic (parallel) projection, an object's size does not change with distance — parallel lines stay parallel and there is no foreshortening, unlike perspective projection.
- tip: Orthographic: size constant with distance, parallel lines parallel (CAD/engineering). Perspective: distant = smaller, lines converge (realistic rendering).

### Q277
- chapter: 6
- topic: Parse trees
- question: In a leftmost derivation, at each step you expand the:
- options:
  - A) Start symbol only
  - B) Leftmost non-terminal
  - C) Rightmost non-terminal
  - D) Any terminal
- answer: B
- reasoning: In a leftmost derivation, the leftmost non-terminal is replaced at each step. A rightmost derivation replaces the rightmost non-terminal. Both can build the same parse tree.
- tip: Leftmost derivation: always expand the leftmost non-terminal. Rightmost: the rightmost. A unique parse tree can have one leftmost and one rightmost derivation.

### Q278
- chapter: 6
- topic: Computer graphics primitives
- question: Scan conversion (rasterization) is the process of:
- options:
  - A) Compressing images
  - B) Converting geometric primitives into pixels
  - C) Scanning paper documents
  - D) Encrypting graphics
- answer: B
- reasoning: Scan conversion (rasterization) converts geometric primitives (lines, polygons, circles) defined in continuous coordinates into the discrete pixels of a raster display. Bresenham's and DDA are line scan-conversion algorithms.
- tip: Scan conversion = rasterization = geometry → pixels. Line: DDA/Bresenham. Polygon: scanline fill. A core step in the graphics pipeline.

### Q279
- chapter: 6
- topic: Turing machine power
- question: A PDA with two stacks is equivalent in power to a:
- options:
  - A) Finite automaton
  - B) Single-stack PDA
  - C) Regular expression
  - D) Turing machine
- answer: D
- reasoning: A PDA with two stacks can simulate a Turing machine's tape (one stack for each side of the head), making it as powerful as a Turing machine. A single stack only gives context-free power.
- tip: 1 stack = context-free (PDA). 2 stacks = Turing-complete (equals a Turing machine). The extra stack provides full read/write memory.

### Q280
- chapter: 6
- topic: Circle drawing
- question: The midpoint circle algorithm exploits which property of a circle?
- options:
  - A) Eight-way symmetry
  - B) Linearity
  - C) Color gradient
  - D) Random distribution
- answer: A
- reasoning: The midpoint circle algorithm computes pixels for one 45° octant and uses the circle's eight-way symmetry to mirror them into the other seven octants, cutting computation by 8×.
- tip: Circle has 8-way symmetry: compute one octant, mirror the rest. Midpoint circle algorithm uses integer decision parameters (like Bresenham).

### Q281
- chapter: 6
- topic: Decidability
- question: A language is decidable (recursive) if:
- options:
  - A) No algorithm exists for it
  - B) It is infinite
  - C) It is regular only
  - D) A Turing machine always halts with yes/no for every input
- answer: D
- reasoning: A language is decidable (recursive) if there is a Turing machine that always halts and correctly answers yes or no for every input. Recursively enumerable languages may not halt on non-members.
- tip: Decidable (recursive): TM always halts with yes/no. Recursively enumerable: TM halts on "yes" but may loop on "no". Decidable ⊂ recursively enumerable.

### Q282
- chapter: 6
- topic: 3D transformations
- question: A 3D transformation matrix in homogeneous coordinates is of size:
- options:
  - A) 2×2
  - B) 4×4
  - C) 3×3
  - D) 5×5
- answer: B
- reasoning: 3D points in homogeneous coordinates are (x, y, z, 1), so 3D transformations (translation, rotation, scaling) use 4×4 matrices. (2D uses 3×3.)
- tip: 2D transforms: 3×3 matrices (points = x,y,1). 3D transforms: 4×4 matrices (points = x,y,z,1). The extra row/column enables translation as multiplication.

### Q283
- chapter: 6
- topic: Grammars
- question: Chomsky Normal Form (CNF) restricts grammar rules to the form:
- options:
  - A) A → ABC
  - B) Any form
  - C) A → aB only
  - D) A → BC or A → a
- answer: D
- reasoning: In Chomsky Normal Form, every rule is either A → BC (two non-terminals) or A → a (one terminal). Any context-free grammar can be converted to CNF, which simplifies parsing (e.g., CYK algorithm).
- tip: CNF: rules are A → BC or A → a. Every CFG converts to CNF. Used by the CYK parsing algorithm. GNF is another normal form (A → aα).

### Q284
- chapter: 6
- topic: Clipping
- question: Sutherland-Hodgman algorithm is used to clip:
- options:
  - A) Lines
  - B) Text
  - C) Polygons
  - D) Circles
- answer: C
- reasoning: The Sutherland-Hodgman algorithm clips a polygon against a clipping window by processing it edge by edge against each window boundary. Cohen-Sutherland and Liang-Barsky clip lines.
- tip: Polygon clipping: Sutherland-Hodgman (clip against each window edge). Line clipping: Cohen-Sutherland, Liang-Barsky. Match the algorithm to the primitive.

### Q285
- chapter: 6
- topic: Automata equivalence
- question: Two finite automata are equivalent if they:
- options:
  - A) Use the same alphabet only
  - B) Look identical
  - C) Accept the same language
  - D) Have the same number of states
- answer: C
- reasoning: Two finite automata are equivalent if and only if they accept exactly the same language, regardless of their state count or structure.
- tip: FA equivalence = same accepted language (not same structure). Minimization gives the unique smallest equivalent DFA.

### Q286
- chapter: 6
- topic: Reducibility
- question: If problem A reduces to problem B and B is decidable, then A is:
- options:
  - A) Regular
  - B) Undecidable
  - C) Decidable
  - D) Unknown
- answer: C
- reasoning: If A reduces to B (you can solve A using a solver for B) and B is decidable, then A is also decidable. Reductions transfer decidability "downward" and undecidability "upward".
- tip: Reduction A ≤ B: if B is decidable, so is A. Contrapositive: if A is undecidable, so is B. Reductions prove (un)decidability by relating problems.

### Q287
- chapter: 6
- topic: Input/output devices
- question: Which of the following is an input device in computer graphics?
- options:
  - A) Plotter
  - B) Printer
  - C) Monitor
  - D) Mouse / digitizing tablet
- answer: D
- reasoning: A mouse or digitizing tablet is a graphics input device (used to point, draw, or select). Monitors, plotters and printers are output devices.
- tip: Graphics input: mouse, tablet, light pen, scanner, joystick. Output: monitor, plotter, printer. Input = into the computer; output = from it.

### Q288
- chapter: 6
- topic: Languages
- question: The set of all strings over an alphabet, including the empty string, is denoted by:
- options:
  - A) Σ⁺
  - B) Σ*
  - C) Σ⁻
  - D) Σ⁰
- answer: B
- reasoning: Σ* (Kleene closure) is the set of all strings over alphabet Σ including the empty string ε. Σ⁺ excludes the empty string (one or more symbols).
- tip: Σ* = all strings including empty ε. Σ⁺ = all non-empty strings. Σ* = Σ⁺ ∪ {ε}. A language is any subset of Σ*.

### Q289
- chapter: 6
- topic: Color models
- question: The RGB color model is based on:
- options:
  - A) Grayscale only
  - B) Additive primaries (red, green, blue)
  - C) Hue and saturation only
  - D) Subtractive primaries
- answer: B
- reasoning: RGB is an additive color model — red, green and blue light are added in different intensities to form colors (used by screens). CMYK is subtractive (used in printing).
- tip: RGB = additive (light: screens, projectors). CMYK = subtractive (ink: printing). HSV/HSL = hue-saturation-value (intuitive for color picking).

### Q290
- chapter: 6
- topic: Intractability
- question: An NP-complete problem is one that is:
- options:
  - A) Easy to solve quickly
  - B) Always undecidable
  - C) Regular
  - D) In NP and at least as hard as every problem in NP
- answer: D
- reasoning: An NP-complete problem is in NP and is as hard as every other NP problem (any NP problem reduces to it). If any NP-complete problem had a polynomial solution, then P = NP.
- tip: NP-complete: in NP + NP-hard (every NP problem reduces to it). Examples: SAT, TSP (decision), graph coloring. Solving one in poly time would prove P = NP.

### Q291
- chapter: 6
- topic: Finite state machines
- question: A Mealy machine's output depends on:
- options:
  - A) The current state and the current input
  - B) The next state only
  - C) The current state only
  - D) Nothing
- answer: A
- reasoning: A Mealy machine's output depends on both the current state and the current input. A Moore machine's output depends only on the current state.
- tip: Mealy: output = f(state, input) — reacts faster, fewer states. Moore: output = f(state only) — more stable, often more states. Both are FSMs.

### Q292
- chapter: 6
- topic: Viewing pipeline
- question: Clipping in the graphics pipeline is performed to:
- options:
  - A) Compress the image
  - B) Add color
  - C) Rotate the scene
  - D) Remove parts of objects outside the viewing window
- answer: D
- reasoning: Clipping removes the portions of objects that lie outside the viewing window/viewport so only the visible parts are rendered, saving processing.
- tip: Clipping = discard geometry outside the view window. Happens before rasterization. Line clipping (Cohen-Sutherland), polygon clipping (Sutherland-Hodgman).

### Q293
- chapter: 6
- topic: Recursively enumerable
- question: Type-0 grammars in the Chomsky hierarchy generate:
- options:
  - A) Context-free languages
  - B) Regular languages
  - C) Recursively enumerable languages
  - D) Context-sensitive languages
- answer: C
- reasoning: Type-0 (unrestricted) grammars generate recursively enumerable languages, recognized by Turing machines. They are the most powerful and least restricted grammar type.
- tip: Type-0 = unrestricted = recursively enumerable (TM). Counter-intuitively, Type-0 is the MOST powerful, Type-3 the most restricted.

### Q294
- chapter: 6
- topic: Shearing
- question: A shear transformation in 2D graphics:
- options:
  - A) Slants the shape in one direction
  - B) Rotates the object
  - C) Changes object size uniformly
  - D) Moves the object only
- answer: A
- reasoning: A shear transformation slants/skews a shape, shifting coordinates proportionally along one axis (e.g., turning a rectangle into a parallelogram). It is not a rigid-body transformation.
- tip: Shear: slants/skews the shape (rectangle → parallelogram). Not rigid-body. Useful for italic text effects and oblique projections.

### Q295
- chapter: 6
- topic: Automata applications
- question: Lexical analysis in a compiler is typically implemented using:
- options:
  - A) A pushdown automaton
  - B) A neural network
  - C) Finite automata / regular expressions
  - D) A Turing machine
- answer: C
- reasoning: Lexical analysis (tokenizing) recognizes patterns like keywords, identifiers and numbers, which are regular languages, so it is implemented with finite automata / regular expressions. Parsing (syntax) uses PDAs/CFGs.
- tip: Compiler phases: lexer = regex/FA (tokens), parser = CFG/PDA (syntax). Lexical = regular; syntactic = context-free. Match the tool to the language class.

### Q296
- chapter: 6
- topic: Pixel concepts
- question: The resolution of a display refers to:
- options:
  - A) Its color depth
  - B) The refresh rate
  - C) The screen size in inches
  - D) The number of pixels (e.g., 1920×1080)
- answer: D
- reasoning: Resolution is the number of pixels, given as width × height (e.g., 1920×1080). Color depth is bits per pixel; refresh rate is frames per second; physical size is separate.
- tip: Resolution = pixel count (1920×1080). Color/bit depth = bits per pixel (color range). Refresh rate = Hz (frames/sec). PPI = pixels per inch (sharpness).

### Q297
- chapter: 6
- topic: Closure properties
- question: Regular languages are closed under:
- options:
  - A) Only union
  - B) Only concatenation
  - C) Union, intersection, and complement
  - D) No operations
- answer: C
- reasoning: Regular languages are closed under union, intersection, complement, concatenation and Kleene star — applying these operations to regular languages always yields a regular language.
- tip: Regular languages are closed under union, intersection, complement, concatenation, star. Context-free languages are NOT closed under intersection or complement.

### Q298
- chapter: 6
- topic: Bresenham circle
- question: Bresenham's circle algorithm primarily uses:
- options:
  - A) Trigonometric functions
  - B) Integer decision parameters
  - C) Floating-point square roots
  - D) Matrix inversion
- answer: B
- reasoning: Bresenham's circle algorithm uses an integer decision parameter to choose the next pixel, avoiding floating-point and trigonometric calculations, making it fast and accurate.
- tip: Bresenham circle: integer decision parameter, no floats/trig, exploits 8-way symmetry. Same integer-efficiency idea as Bresenham's line algorithm.

### Q299
- chapter: 6
- topic: Turing machine variants
- question: A non-deterministic Turing machine is, in terms of computational power, ____ a deterministic one.
- options:
  - A) Less powerful than
  - B) More powerful than
  - C) Unrelated to
  - D) Equal in power to
- answer: D
- reasoning: A non-deterministic Turing machine is equal in computational power to a deterministic one — a DTM can simulate an NTM (though possibly with exponential time). They recognize the same class of languages.
- tip: NTM = DTM in language power (a DTM can simulate an NTM). The difference is efficiency (time), which is the heart of the P vs NP question.

### Q300
- chapter: 6
- topic: Frame buffer
- question: The number of bits per pixel in the frame buffer determines the:
- options:
  - A) Refresh rate
  - B) Pixel count
  - C) Screen size
  - D) Number of displayable colors
- answer: D
- reasoning: The bits per pixel (color/bit depth) in the frame buffer determines how many distinct colors can be displayed — e.g., 8 bits = 256 colors, 24 bits = ~16.7 million colors.
- tip: Bits per pixel = color depth = number of colors (n bits → 2ⁿ colors). 24-bit "true color" = 16.7M colors. More bits = more colors but more memory.

# CHAPTER 7 — Data Structures & Algorithms, DBMS & Operating Systems (50)

### Q301
- chapter: 7
- topic: Stack
- question: A stack follows which ordering principle?
- options:
  - A) FIFO
  - B) Priority
  - C) LIFO
  - D) Random
- answer: C
- reasoning: A stack is LIFO (Last In, First Out) — the last element pushed is the first popped. Push and pop happen at the same end (the top).
- tip: Stack = LIFO (push/pop at top). Queue = FIFO. Uses: function calls, undo, expression evaluation, DFS backtracking. All O(1).

### Q302
- chapter: 7
- topic: Queue
- question: A queue follows which ordering principle?
- options:
  - A) Random
  - B) Priority
  - C) FIFO
  - D) LIFO
- answer: C
- reasoning: A queue is FIFO (First In, First Out) — the first element enqueued is the first dequeued. Insertion is at the rear, removal at the front.
- tip: Queue = FIFO (enqueue rear, dequeue front). Uses: BFS, scheduling, buffering. Variants: circular queue, priority queue, deque.

### Q303
- chapter: 7
- topic: Expression conversion
- question: The postfix form of the infix expression A + B * C is:
- options:
  - A) ABC+*
  - B) AB+C*
  - C) ABC*+
  - D) +A*BC
- answer: C
- reasoning: Operator precedence makes it A + (B*C). Converting: B*C → BC*, then A + BC* → ABC*+. Operators follow their operands in postfix.
- tip: Postfix evaluation uses a stack (operand→push, operator→pop 2/compute/push). (A+B)*(C-D) → AB+CD-*. No parentheses needed.

### Q304
- chapter: 7
- topic: Graph traversal
- question: Which data structures are used in BFS and DFS respectively?
- options:
  - A) Stack / Queue
  - B) Heap / Stack
  - C) Queue / Stack
  - D) Queue / Heap
- answer: C
- reasoning: BFS explores level by level using a queue (FIFO); DFS explores deep first using a stack (LIFO) or recursion (the call stack).
- tip: BFS = Queue (level by level, shortest path in unweighted graphs). DFS = Stack/recursion (depth-first, cycle detection, topological sort).

### Q305
- chapter: 7
- topic: Sorting complexity
- question: The worst-case time complexity of quicksort is:
- options:
  - A) O(n log n)
  - B) O(n)
  - C) O(n²)
  - D) O(log n)
- answer: C
- reasoning: Quicksort's worst case is O(n²), occurring when the pivot is always the smallest or largest (e.g., already sorted input with a naive pivot), giving unbalanced partitions. Average case is O(n log n).
- tip: Quicksort: avg O(n log n), worst O(n²). Mergesort: always O(n log n). Heapsort: always O(n log n). Quicksort is fastest on average (cache-friendly).

### Q306
- chapter: 7
- topic: Searching
- question: Binary search requires the array to be:
- options:
  - A) Circular
  - B) Unsorted
  - C) Linked
  - D) Sorted
- answer: D
- reasoning: Binary search repeatedly halves the search space by comparing with the middle element, which only works if the array is sorted. It runs in O(log n).
- tip: Binary search: sorted array required, O(log n), O(1) space (iterative). n=1,000,000 → only ~20 comparisons. Linear search works on unsorted, O(n).

### Q307
- chapter: 7
- topic: BST traversal
- question: An in-order traversal of a Binary Search Tree produces keys in:
- options:
  - A) Reverse order
  - B) Sorted (ascending) order
  - C) Random order
  - D) Level order
- answer: B
- reasoning: In-order traversal (Left → Root → Right) of a BST visits nodes in ascending sorted order, because the BST property guarantees left < root < right.
- tip: BST in-order = sorted ascending (reverse in-order = descending). Pre-order = copy tree. Post-order = delete tree. Level-order = BFS.

### Q308
- chapter: 7
- topic: Tree properties
- question: A binary tree node can have at most how many children?
- options:
  - A) Unlimited
  - B) 3
  - C) 2
  - D) 1
- answer: C
- reasoning: A binary tree node has at most two children (left and right) by definition. An n-ary tree allows up to n children.
- tip: Binary tree: ≤2 children. Full: every node has 0 or 2 children. Complete: all levels filled except last (left to right). Perfect: all leaves at same level.

### Q309
- chapter: 7
- topic: Hashing
- question: The worst-case time complexity of search in a hash table is:
- options:
  - A) O(n)
  - B) O(1)
  - C) O(log n)
  - D) O(n²)
- answer: A
- reasoning: Hash tables offer O(1) average search, but in the worst case (all keys collide into one bucket) search degrades to O(n). Good hash functions and a low load factor keep it near O(1).
- tip: Hash table: O(1) average, O(n) worst (collisions). Collision handling: chaining or open addressing (probing). Keep load factor < 0.7.

### Q310
- chapter: 7
- topic: Linked lists
- question: In a circular linked list, the last node points to:
- options:
  - A) The first node
  - B) Itself
  - C) NULL
  - D) A random node
- answer: A
- reasoning: In a circular linked list the last node's next pointer points back to the first node, forming a loop. A singly linked list ends with NULL.
- tip: Singly LL: last → NULL. Circular LL: last → first (loop). Doubly LL: each node has next and prev. Circular lists suit round-robin scheduling.

### Q311
- chapter: 7
- topic: Sorting properties
- question: Which sorting algorithm is stable and always runs in O(n log n)?
- options:
  - A) Selection sort
  - B) Merge sort
  - C) Quicksort
  - D) Heap sort
- answer: B
- reasoning: Merge sort is stable (keeps the relative order of equal elements) and always O(n log n), but needs O(n) extra space. Quicksort is O(n²) worst-case; heap sort is not stable.
- tip: Merge sort: stable, always O(n log n), O(n) space. Quicksort: in-place, avg O(n log n), not stable. Heap sort: in-place, O(n log n), not stable.

### Q312
- chapter: 7
- topic: Balanced trees
- question: The search time in a balanced BST with n nodes is:
- options:
  - A) O(n log n)
  - B) O(log n)
  - C) O(n)
  - D) O(1)
- answer: B
- reasoning: A balanced BST has height O(log n), so search traverses at most O(log n) levels. An unbalanced BST (a chain) degrades to O(n).
- tip: Balanced BST: search/insert/delete = O(log n). Unbalanced (skewed) = O(n). Self-balancing: AVL (strict), Red-Black (used in C++ STL map/set).

### Q313
- chapter: 7
- topic: Graph algorithms
- question: Dijkstra's algorithm finds the:
- options:
  - A) Shortest path from a source to all vertices
  - B) Strongly connected components
  - C) Topological order
  - D) Minimum spanning tree
- answer: A
- reasoning: Dijkstra's algorithm finds the shortest paths from a single source to all other vertices in a graph with non-negative edge weights, using a priority queue (greedy approach).
- tip: Dijkstra: single-source shortest path, non-negative weights, greedy + priority queue. Bellman-Ford handles negative weights. Floyd-Warshall = all-pairs.

### Q314
- chapter: 7
- topic: Minimum spanning tree
- question: Which algorithm finds a Minimum Spanning Tree?
- options:
  - A) Kruskal's
  - B) Dijkstra's
  - C) Floyd-Warshall
  - D) DFS
- answer: A
- reasoning: Kruskal's algorithm builds a Minimum Spanning Tree by adding the smallest-weight edges that don't form a cycle (using union-find). Prim's algorithm also finds an MST (growing from one vertex).
- tip: MST algorithms: Kruskal (sort edges, union-find), Prim (grow from a vertex, priority queue). MST connects all vertices with minimum total edge weight, no cycles.

### Q315
- chapter: 7
- topic: DBMS keys
- question: A foreign key is used to:
- options:
  - A) Encrypt data
  - B) Speed up all queries
  - C) Establish a relationship between two tables
  - D) Uniquely identify a row
- answer: C
- reasoning: A foreign key references the primary key of another table, establishing a relationship and enforcing referential integrity (you can't reference a non-existent record).
- tip: Primary key: unique + not null (identifies rows). Foreign key: references another table's PK (links tables, can be null, can repeat).

### Q316
- chapter: 7
- topic: SQL
- question: Which SQL clause filters groups after a GROUP BY?
- options:
  - A) WHERE
  - B) HAVING
  - C) GROUP BY
  - D) ORDER BY
- answer: B
- reasoning: HAVING filters groups after aggregation (and can use aggregate functions), while WHERE filters individual rows before grouping and cannot use aggregates.
- tip: WHERE = filter rows (before grouping). HAVING = filter groups (after GROUP BY, allows aggregates). Execution: FROM→WHERE→GROUP BY→HAVING→SELECT→ORDER BY.

### Q317
- chapter: 7
- topic: Normalization
- question: Which normal form removes partial dependency?
- options:
  - A) BCNF
  - B) 3NF
  - C) 2NF
  - D) 1NF
- answer: C
- reasoning: 2NF removes partial dependency — a non-key attribute depending on only part of a composite primary key. It requires full functional dependence on the whole key.
- tip: 1NF: atomic values. 2NF: no partial dependency. 3NF: no transitive dependency. BCNF: every determinant is a candidate key.

### Q318
- chapter: 7
- topic: Normalization
- question: 3NF removes which type of dependency?
- options:
  - A) Partial
  - B) Transitive
  - C) Join
  - D) Multivalued
- answer: B
- reasoning: 3NF removes transitive dependency, where a non-key attribute depends on another non-key attribute that depends on the primary key (PK → B → A).
- tip: Partial dependency → fixed by 2NF. Transitive dependency → fixed by 3NF. Multivalued dependency → 4NF. Each NF removes a specific anomaly.

### Q319
- chapter: 7
- topic: Transactions
- question: The ACID property ensuring a transaction is all-or-nothing is:
- options:
  - A) Consistency
  - B) Durability
  - C) Isolation
  - D) Atomicity
- answer: D
- reasoning: Atomicity guarantees a transaction is all-or-nothing: either all its operations complete or none do (rollback on failure). The others address validity, concurrency, and persistence.
- tip: ACID: Atomicity (all or nothing), Consistency (valid states), Isolation (concurrent = sequential effect), Durability (committed = permanent).

### Q320
- chapter: 7
- topic: SQL commands
- question: Which SQL command removes a table's structure entirely?
- options:
  - A) DELETE
  - B) REMOVE
  - C) DROP
  - D) TRUNCATE
- answer: C
- reasoning: DROP removes the entire table including its structure, data, indexes and constraints. DELETE removes selected rows (structure stays); TRUNCATE removes all rows but keeps the structure.
- tip: DELETE: rows (DML, rollback-able). TRUNCATE: all rows, keep structure (DDL). DROP: whole table gone (DDL). REMOVE isn't valid SQL.

### Q321
- chapter: 7
- topic: OS scheduling
- question: Which CPU scheduling algorithm can cause starvation?
- options:
  - A) None
  - B) FCFS
  - C) Priority scheduling
  - D) Round Robin
- answer: C
- reasoning: Priority scheduling can starve low-priority processes if higher-priority ones keep arriving. The fix is aging (gradually raising a waiting process's priority). FCFS and Round Robin don't starve.
- tip: Priority scheduling → starvation (fix: aging). FCFS: convoy effect. SJF: minimum avg wait but starvation. Round Robin: fair, no starvation.

### Q322
- chapter: 7
- topic: Deadlock
- question: Which is NOT one of the four necessary conditions for deadlock?
- options:
  - A) Hold and wait
  - B) Preemption
  - C) Mutual exclusion
  - D) Circular wait
- answer: B
- reasoning: The four Coffman conditions are mutual exclusion, hold and wait, NO preemption, and circular wait. "Preemption" (the ability to take resources) would prevent deadlock, so it isn't a condition.
- tip: Coffman conditions: mutual exclusion, hold and wait, NO preemption, circular wait. Break any one to prevent deadlock. Preemption is a fix, not a cause.

### Q323
- chapter: 7
- topic: Page replacement
- question: Belady's anomaly occurs in which page replacement algorithm?
- options:
  - A) Optimal
  - B) FIFO
  - C) LRU
  - D) LFU
- answer: B
- reasoning: Belady's anomaly — more page frames causing more page faults — occurs only in FIFO. LRU and Optimal are "stack algorithms" and never suffer from it.
- tip: Belady's anomaly = FIFO only (more frames → more faults). LRU, Optimal immune (stack algorithms). If asked "which is NOT affected?" → LRU.

### Q324
- chapter: 7
- topic: Memory management
- question: Thrashing occurs when:
- options:
  - A) The cache is full
  - B) The system spends more time paging than executing
  - C) The disk fails
  - D) The CPU is idle
- answer: B
- reasoning: Thrashing happens when processes lack enough frames for their working sets, causing constant page faults so the CPU spends most time swapping pages rather than doing useful work.
- tip: Thrashing = excessive paging (CPU busy with page I/O, low utilization). Fix: working set model, page-fault frequency control, reduce multiprogramming.

### Q325
- chapter: 7
- topic: Synchronization
- question: A semaphore is primarily used for:
- options:
  - A) Scheduling priority
  - B) File storage
  - C) Process synchronization
  - D) Memory allocation
- answer: C
- reasoning: A semaphore is an integer variable accessed via atomic wait (P) and signal (V) operations, used to synchronize processes and control access to shared resources, preventing race conditions.
- tip: Semaphore: wait(P)/signal(V), for synchronization. Binary semaphore ≈ mutex. Classic problems: producer-consumer, readers-writers, dining philosophers.

### Q326
- chapter: 7
- topic: Heap
- question: The time complexity of inserting an element into a binary heap is:
- options:
  - A) O(n log n)
  - B) O(1)
  - C) O(log n)
  - D) O(n)
- answer: C
- reasoning: Insertion adds the element at the next leaf and "bubbles up" (heapify-up), taking at most the height of the heap = O(log n). Building a heap from n elements is O(n).
- tip: Heap: insert O(log n), delete-min/max O(log n), peek O(1), build-heap O(n). Powers priority queues and heapsort. Don't confuse build-heap O(n) with n inserts O(n log n).

### Q327
- chapter: 7
- topic: SQL joins
- question: Which JOIN returns all rows from the left table and matched rows from the right?
- options:
  - A) INNER JOIN
  - B) CROSS JOIN
  - C) RIGHT OUTER JOIN
  - D) LEFT OUTER JOIN
- answer: D
- reasoning: A LEFT OUTER JOIN returns all rows from the left table plus matching right-table rows, filling NULLs where there is no match. INNER JOIN returns only matched rows.
- tip: INNER = matches only. LEFT = all left + matched right (NULLs for unmatched). RIGHT = all right. FULL OUTER = all from both. CROSS = Cartesian product.

### Q328
- chapter: 7
- topic: OS scheduling
- question: Round Robin scheduling is most suitable for:
- options:
  - A) Single-process systems
  - B) Hard real-time deadlines
  - C) Batch systems
  - D) Time-sharing (interactive) systems
- answer: D
- reasoning: Round Robin gives each process a fixed time quantum in rotation, providing fairness and good response time — ideal for time-sharing/interactive systems, with no starvation.
- tip: Round Robin: fixed quantum, fair, no starvation, good for interactive systems. Quantum too big → like FCFS; too small → high context-switch overhead.

### Q329
- chapter: 7
- topic: Database transactions
- question: The ACID property ensuring committed changes survive a crash is:
- options:
  - A) Durability
  - B) Consistency
  - C) Isolation
  - D) Atomicity
- answer: A
- reasoning: Durability guarantees that once a transaction commits, its changes persist even after a system crash, typically using write-ahead logging and disk persistence.
- tip: Durability = committed data is permanent (survives crash), via logs/journals. Atomicity = all-or-nothing. Don't confuse the two.

### Q330
- chapter: 7
- topic: B-trees
- question: B-trees and B+ trees are mainly used in:
- options:
  - A) Graphics rendering
  - B) CPU registers
  - C) Network routing
  - D) Database and file system indexing
- answer: D
- reasoning: B-trees and B+ trees are balanced multi-way search trees that minimize disk accesses, making them ideal for database and file-system indexing. B+ trees store data only in leaves.
- tip: B-tree/B+ tree: balanced, multi-way, minimize disk reads → database/file indexes (MySQL, etc.). B+ tree keeps data in leaves with linked leaves for range queries.

### Q331
- chapter: 7
- topic: Stack applications
- question: A stack is used to evaluate which kind of expression directly?
- options:
  - A) Infix
  - B) Only numbers
  - C) Boolean only
  - D) Postfix (Reverse Polish)
- answer: D
- reasoning: A stack evaluates postfix expressions directly: push operands, and on an operator pop two operands, compute, and push the result. Infix typically must be converted to postfix first.
- tip: Stack evaluates postfix directly. Infix→postfix conversion also uses a stack (Shunting Yard). Compilers convert infix to postfix internally.

### Q332
- chapter: 7
- topic: Process states
- question: A process that is waiting for the CPU is in which state?
- options:
  - A) Blocked/Waiting
  - B) Running
  - C) Ready
  - D) Terminated
- answer: C
- reasoning: A process in the Ready state is waiting to be assigned the CPU. Running means it's executing; Blocked/Waiting means it's waiting for an I/O or event, not the CPU.
- tip: Process states: New → Ready (waiting for CPU) → Running → (Blocked if waiting for I/O) → Terminated. Ready = wants CPU; Blocked = wants I/O/event.

### Q333
- chapter: 7
- topic: Hashing
- question: Collision resolution by storing colliding elements in a linked list at each bucket is called:
- options:
  - A) Quadratic probing
  - B) Linear probing
  - C) Chaining
  - D) Double hashing
- answer: C
- reasoning: Chaining (separate chaining) resolves collisions by keeping a linked list (or similar) of all elements that hash to the same bucket. Probing methods (linear, quadratic, double) instead find another open slot.
- tip: Collision resolution: chaining (linked list per bucket) vs open addressing (linear/quadratic probing, double hashing). Chaining handles high load factors better.

### Q334
- chapter: 7
- topic: Concurrency
- question: A race condition occurs when:
- options:
  - A) Memory is full
  - B) A process finishes first
  - C) The outcome depends on the uncontrolled timing of concurrent accesses to shared data
  - D) Two processes run on different CPUs
- answer: C
- reasoning: A race condition arises when multiple processes/threads access shared data concurrently and the result depends on the unpredictable order of execution. Mutual exclusion (locks, semaphores) prevents it.
- tip: Race condition: outcome depends on timing of concurrent shared-data access. Fix: mutual exclusion (locks, semaphores, mutexes) over the critical section.

### Q335
- chapter: 7
- topic: Searching complexity
- question: The time complexity of linear search in the worst case is:
- options:
  - A) O(1)
  - B) O(log n)
  - C) O(n²)
  - D) O(n)
- answer: D
- reasoning: Linear search checks each element in turn, so in the worst case (target last or absent) it examines all n elements — O(n). It works on unsorted data, unlike binary search.
- tip: Linear search: O(n), works on unsorted. Binary search: O(log n), needs sorted. For large sorted data, binary search is dramatically faster.

### Q336
- chapter: 7
- topic: E-R model
- question: In an E-R diagram, an entity is represented by a:
- options:
  - A) Diamond
  - B) Line
  - C) Rectangle
  - D) Ellipse
- answer: C
- reasoning: In an Entity-Relationship diagram, a rectangle represents an entity, a diamond represents a relationship, and an ellipse represents an attribute.
- tip: E-R symbols: rectangle = entity, diamond = relationship, ellipse = attribute, double rectangle = weak entity, double diamond = identifying relationship.

### Q337
- chapter: 7
- topic: Tree traversal
- question: Which tree traversal visits nodes level by level?
- options:
  - A) Pre-order
  - B) Post-order
  - C) Level-order
  - D) In-order
- answer: C
- reasoning: Level-order (breadth-first) traversal visits nodes level by level using a queue. Pre-, in- and post-order are depth-first traversals using a stack/recursion.
- tip: Level-order = BFS = uses a queue. Pre/in/post-order = DFS = stack/recursion. "Level by level" → level-order traversal.

### Q338
- chapter: 7
- topic: Deadlock handling
- question: The Banker's algorithm is used for deadlock:
- options:
  - A) Prevention
  - B) Avoidance
  - C) Recovery
  - D) Detection
- answer: B
- reasoning: The Banker's algorithm is a deadlock-avoidance method: it grants a resource request only if the system remains in a safe state (a safe sequence exists). It requires knowing maximum resource needs in advance.
- tip: Banker's algorithm = deadlock AVOIDANCE (checks for a safe state before granting). Uses Available, Max, Allocation, Need matrices. Safe state → no deadlock.

### Q339
- chapter: 7
- topic: Normalization purpose
- question: The main goal of normalization is to:
- options:
  - A) Increase redundancy
  - B) Reduce redundancy and update anomalies
  - C) Encrypt data
  - D) Speed up every query
- answer: B
- reasoning: Normalization organizes data to reduce redundancy and eliminate insertion, update and deletion anomalies by decomposing tables. It can slow some reads (more joins), so denormalization is sometimes used.
- tip: Normalization: reduce redundancy + anomalies (1NF→2NF→3NF→BCNF). Trade-off: more joins, possibly slower reads. Denormalization adds redundancy for speed.

### Q340
- chapter: 7
- topic: Virtual memory
- question: In demand paging, a page is loaded into memory:
- options:
  - A) Randomly
  - B) Only when it is referenced (a page fault occurs)
  - C) At program startup
  - D) Never
- answer: B
- reasoning: Demand paging loads a page into memory only when it is actually referenced, triggering a page fault that fetches it from disk. This avoids loading unused pages, saving memory.
- tip: Demand paging: load pages on first reference (lazy loading). A page fault fetches from disk. Reduces memory use but causes faults; too many → thrashing.

### Q341
- chapter: 7
- topic: Doubly linked list
- question: A doubly linked list node contains:
- options:
  - A) Data plus pointers to both the next and previous nodes
  - B) Only pointers
  - C) Only a data field
  - D) Data plus one next pointer
- answer: A
- reasoning: A doubly linked list node holds data plus two pointers — to the next and previous nodes — allowing bidirectional traversal at the cost of extra memory.
- tip: Singly LL: one next pointer (forward only). Doubly LL: next + prev (bidirectional, more memory). Doubly lists ease deletion and backward traversal.

### Q342
- chapter: 7
- topic: SQL aggregate
- question: Which SQL function counts the number of rows?
- options:
  - A) AVG()
  - B) SUM()
  - C) COUNT()
  - D) MAX()
- answer: C
- reasoning: COUNT() returns the number of rows (or non-null values of a column). SUM totals values, AVG averages them, and MAX finds the largest.
- tip: Aggregates: COUNT (rows), SUM (total), AVG (average), MIN/MAX (extremes). Used with GROUP BY. COUNT(*) counts all rows including NULLs.

### Q343
- chapter: 7
- topic: Process vs thread
- question: Compared to processes, threads of the same process share:
- options:
  - A) The same address space (code, data, heap)
  - B) Separate memory
  - C) Nothing
  - D) Only the CPU
- answer: A
- reasoning: Threads of one process share the same address space (code, data, open files, heap) but have their own stack and registers, making thread creation and switching lighter than for processes.
- tip: Threads share address space (code/data/heap) but have own stack/registers. Lighter than processes (which have separate memory). "Lightweight process."

### Q344
- chapter: 7
- topic: Graph representation
- question: For a sparse graph, the most memory-efficient representation is:
- options:
  - A) Adjacency list
  - B) Adjacency matrix
  - C) 2D array
  - D) Incidence matrix
- answer: A
- reasoning: An adjacency list uses O(V+E) space, efficient for sparse graphs (few edges). An adjacency matrix uses O(V²) regardless of edge count, wasteful for sparse graphs.
- tip: Adjacency list: O(V+E), good for sparse graphs. Adjacency matrix: O(V²), good for dense graphs and O(1) edge lookup. Choose by graph density.

### Q345
- chapter: 7
- topic: Mutual exclusion
- question: A mutex differs from a counting semaphore in that a mutex:
- options:
  - A) Is binary and has ownership (only the locker can unlock)
  - B) Can't be locked
  - C) Is slower
  - D) Can have any integer value
- answer: A
- reasoning: A mutex is binary (locked/unlocked) and has ownership — only the thread that locked it may unlock it. A counting semaphore can take many values and can be signaled by a different process.
- tip: Mutex: binary + ownership (locker unlocks). Counting semaphore: any value, no ownership (any process can signal). Mutex for exclusive access; semaphore for resource pools.

### Q346
- chapter: 7
- topic: Sorting stability
- question: A sorting algorithm is "stable" if it:
- options:
  - A) Uses no extra memory
  - B) Never crashes
  - C) Preserves the relative order of equal elements
  - D) Runs in O(n)
- answer: C
- reasoning: A stable sort keeps equal-valued elements in their original relative order. This matters when sorting by multiple keys. Merge sort and insertion sort are stable; quicksort and heapsort are not.
- tip: Stable sorts: merge, insertion, bubble, counting. Unstable: quicksort, heapsort, selection. Stability matters for multi-key sorting.

### Q347
- chapter: 7
- topic: OS structure
- question: The part of the OS that always remains in memory and manages core functions is the:
- options:
  - A) Kernel
  - B) Shell
  - C) Editor
  - D) Compiler
- answer: A
- reasoning: The kernel is the core of the OS, always resident in memory, managing processes, memory, devices and system calls. The shell is a user interface to the OS, not the core.
- tip: Kernel = core OS (processes, memory, devices, system calls), always in memory. Shell = user interface (command interpreter). Kernel modes: monolithic, microkernel, hybrid.

### Q348
- chapter: 7
- topic: Indexing
- question: A database index primarily improves:
- options:
  - A) Encryption
  - B) Storage savings
  - C) Query (search) speed
  - D) Insert speed
- answer: C
- reasoning: An index speeds up data retrieval (search/lookup) by providing a fast access path (often a B+ tree), at the cost of extra storage and slower inserts/updates (the index must be maintained).
- tip: Index: faster reads/searches, slower writes (must update the index) + extra storage. Usually a B+ tree. Index columns used in WHERE/JOIN/ORDER BY.

### Q349
- chapter: 7
- topic: Recursion vs iteration
- question: Compared to iteration, recursion generally uses:
- options:
  - A) More memory (call stack frames)
  - B) The same memory always
  - C) Less memory
  - D) No memory
- answer: A
- reasoning: Recursion uses additional memory for each call's stack frame (parameters, locals, return address), so deep recursion can overflow the stack. Iteration uses constant stack space.
- tip: Recursion: clean code but uses stack frames (O(depth) memory, overflow risk). Iteration: O(1) stack. Tail-call optimization can reduce recursion's cost (if supported).

### Q350
- chapter: 7
- topic: File allocation
- question: Which file allocation method can cause external fragmentation?
- options:
  - A) Linked allocation
  - B) Hashing
  - C) Indexed allocation
  - D) Contiguous allocation
- answer: D
- reasoning: Contiguous allocation stores a file in consecutive blocks, giving fast access but causing external fragmentation as files are created and deleted. Linked and indexed allocation avoid external fragmentation.
- tip: Contiguous: fast access, external fragmentation. Linked: no external fragmentation, slow random access. Indexed: index block per file, good random access.

# CHAPTER 8 — Software Engineering & OOAD (50)

### Q351
- chapter: 8
- topic: SDLC models
- question: The classical SDLC model with strictly sequential phases is the:
- options:
  - A) RAD model
  - B) Waterfall model
  - C) Spiral model
  - D) Agile model
- answer: B
- reasoning: The Waterfall model follows a strict linear sequence (requirements → design → implementation → testing → deployment → maintenance) where each phase completes before the next begins. It suits stable requirements.
- tip: Waterfall: sequential, no iteration, stable requirements. Spiral: risk-driven. Agile: iterative sprints. V-model: testing parallel to each phase.

### Q352
- chapter: 8
- topic: Spiral model
- question: The spiral model's distinguishing feature is:
- options:
  - A) Speed
  - B) No documentation
  - C) Risk analysis in each iteration
  - D) No customer involvement
- answer: C
- reasoning: The spiral model (Boehm) performs explicit risk analysis and mitigation in every iteration, making it ideal for large, complex, high-risk projects. Each loop has planning, risk analysis, engineering and evaluation.
- tip: Spiral = Waterfall + prototyping + RISK analysis. "Which model handles risk best?" → Spiral. Each loop adds and refines functionality.

### Q353
- chapter: 8
- topic: Agile
- question: Agile development is best suited for projects with:
- options:
  - A) No customer
  - B) No testing
  - C) Frequently changing requirements
  - D) Fixed, fully known requirements
- answer: C
- reasoning: Agile delivers in short iterations and embraces change, making it ideal for projects with evolving requirements. It values working software and customer collaboration over heavy documentation.
- tip: Agile: iterative sprints, embraces change, customer collaboration (best for evolving requirements). Frameworks: Scrum, Kanban. Not "no documentation/testing."

### Q354
- chapter: 8
- topic: Requirements
- question: SRS stands for:
- options:
  - A) Software Release Standard
  - B) Standard Requirement Set
  - C) Software Requirements Specification
  - D) System Run Sheet
- answer: C
- reasoning: The Software Requirements Specification (SRS) documents what the software should do — functional and non-functional requirements, constraints and interfaces. IEEE 830 is its standard.
- tip: SRS = what the system does (functional + non-functional requirements). Should be unambiguous, complete, consistent, verifiable. IEEE 830 standard.

### Q355
- chapter: 8
- topic: Requirement types
- question: "The system shall respond within 2 seconds" is a:
- options:
  - A) Design constraint
  - B) Non-functional requirement
  - C) Functional requirement
  - D) Domain requirement
- answer: B
- reasoning: This describes how well the system performs (a performance quality attribute), which is a non-functional requirement. Functional requirements describe what the system does.
- tip: Functional = WHAT (login, search). Non-functional = HOW WELL (performance, security, usability). FURPS+. "Within X seconds" = performance NFR.

### Q356
- chapter: 8
- topic: Design principles
- question: Good software design should have coupling that is ____ and cohesion that is ____.
- options:
  - A) High, high
  - B) Low, low
  - C) Low, high
  - D) High, low
- answer: C
- reasoning: Low coupling (modules independent) and high cohesion (a module does one thing well) produce maintainable, testable software. This is the golden rule of modular design.
- tip: "Low coupling, high cohesion" = the golden rule. Low coupling = isolated changes. High cohesion = focused modules (single responsibility).

### Q357
- chapter: 8
- topic: Testing
- question: Black-box testing is based on:
- options:
  - A) Internal code structure
  - B) Code coverage
  - C) Input/output specifications
  - D) Path testing
- answer: C
- reasoning: Black-box testing checks functionality from inputs and expected outputs without knowledge of internal code. White-box testing examines internal code paths and coverage.
- tip: Black-box = functional, no code knowledge (equivalence partitioning, boundary value). White-box = structural, code-based (statement/branch/path coverage).

### Q358
- chapter: 8
- topic: Testing levels
- question: Unit testing is typically performed by:
- options:
  - A) Customers
  - B) Developers
  - C) Managers
  - D) End users
- answer: B
- reasoning: Unit testing checks the smallest units (functions/methods) in isolation and needs code knowledge, so developers perform it (often with frameworks like JUnit or pytest).
- tip: Levels: Unit (developer, white-box) → Integration → System (QA, black-box) → Acceptance (customer). The V-model pairs each with a development phase.

### Q359
- chapter: 8
- topic: Cost estimation
- question: COCOMO is a model used for:
- options:
  - A) Cost/effort estimation
  - B) Deployment
  - C) Design
  - D) Testing
- answer: A
- reasoning: COCOMO (Constructive Cost Model) estimates development effort (person-months), cost and schedule based on project size (KLOC) and cost-driver attributes.
- tip: COCOMO = effort/cost/schedule estimation from size (KLOC). Modes: organic, semi-detached, embedded. Function Point analysis is a language-independent alternative.

### Q360
- chapter: 8
- topic: UML
- question: In UML, a use case diagram shows:
- options:
  - A) Deployment nodes
  - B) Interactions between actors and system functionality
  - C) Class internals
  - D) Object states
- answer: B
- reasoning: A use case diagram captures functional requirements from the user's perspective, showing actors, use cases and their relationships — who uses the system and what they do.
- tip: UML behavioral: use case (actors + functionality), sequence, activity, state. Structural: class, object, component, deployment. Use case = functional requirements.

### Q361
- chapter: 8
- topic: UML
- question: Which UML diagram shows messages exchanged between objects over time?
- options:
  - A) Package diagram
  - B) Class diagram
  - C) Component diagram
  - D) Sequence diagram
- answer: D
- reasoning: A sequence diagram shows objects on a horizontal axis with time flowing downward and messages as arrows between lifelines — ideal for modeling time-ordered interactions.
- tip: Sequence diagram = time-ordered messages between objects. Communication/collaboration diagram = same interactions, structure-focused (no time axis).

### Q362
- chapter: 8
- topic: Design patterns
- question: The design pattern ensuring only one instance of a class exists is:
- options:
  - A) Factory
  - B) Observer
  - C) Singleton
  - D) Adapter
- answer: C
- reasoning: The Singleton pattern restricts a class to one instance with a global access point (private constructor + static accessor), used for loggers, config, connection pools.
- tip: Singleton = one instance + global access. Factory = create objects. Observer = one-to-many notification (events, MVC). Adapter = interface compatibility.

### Q363
- chapter: 8
- topic: Verification vs validation
- question: Verifying that software meets its specification is called:
- options:
  - A) Verification
  - B) Debugging
  - C) Validation
  - D) Compilation
- answer: A
- reasoning: Verification ("Are we building the product right?") checks software against its specification via reviews and inspections. Validation ("Are we building the right product?") checks it meets user needs via testing.
- tip: Verification = "building it right" (meets spec, static reviews). Validation = "building the right thing" (meets user needs, dynamic testing). V&V together ensure quality.

### Q364
- chapter: 8
- topic: Coupling and cohesion
- question: A module that performs one well-defined task has:
- options:
  - A) High coupling
  - B) High cohesion
  - C) No cohesion
  - D) Low cohesion
- answer: B
- reasoning: A module focused on a single, well-defined task has high cohesion, which is desirable for maintainability. Cohesion measures how focused a module's responsibilities are.
- tip: High cohesion = module does one thing (functional cohesion, best). Low cohesion = unrelated tasks (coincidental, worst). Pair with low coupling.

### Q365
- chapter: 8
- topic: Testing types
- question: Testing performed by the end user before final acceptance is:
- options:
  - A) Integration testing
  - B) Acceptance testing
  - C) Unit testing
  - D) Smoke testing
- answer: B
- reasoning: Acceptance testing (UAT) is performed by the customer/end user to validate that the system meets requirements and is ready for delivery. It is the final testing phase.
- tip: Acceptance/UAT = customer validates requirements (final phase). Alpha = in-house simulated users. Beta = real users, real environment. Unit/integration/system come earlier.

### Q366
- chapter: 8
- topic: Software metrics
- question: Function Point analysis measures software size in a way that is:
- options:
  - A) Based on team size
  - B) Language-dependent
  - C) Based on lines of code only
  - D) Language-independent
- answer: D
- reasoning: Function Point analysis measures functionality (inputs, outputs, queries, files, interfaces) independent of programming language, unlike LOC which depends on language and style.
- tip: Function Points: language-independent size (counts I/O, queries, files, interfaces). LOC: simple but language-dependent. FP is better for early estimation.

### Q367
- chapter: 8
- topic: Maintenance
- question: Modifying software to adapt it to a new operating environment is which type of maintenance?
- options:
  - A) Corrective
  - B) Perfective
  - C) Adaptive
  - D) Preventive
- answer: C
- reasoning: Adaptive maintenance changes software to keep it usable in a changed or new environment (new OS, hardware, regulations). Corrective fixes bugs; perfective adds features/improvements; preventive reduces future problems.
- tip: Maintenance types: Corrective (fix bugs), Adaptive (new environment), Perfective (new features/improvements), Preventive (avoid future issues). Perfective is usually the largest.

### Q368
- chapter: 8
- topic: Process maturity
- question: CMMI is a framework used to assess:
- options:
  - A) Software process maturity
  - B) Network speed
  - C) Code syntax
  - D) Hardware quality
- answer: A
- reasoning: CMMI (Capability Maturity Model Integration) assesses and improves an organization's software process maturity across five levels (Initial, Managed, Defined, Quantitatively Managed, Optimizing).
- tip: CMMI: 5 maturity levels (Initial → Managed → Defined → Quantitatively Managed → Optimizing). Higher level = more mature, predictable processes.

### Q369
- chapter: 8
- topic: Data flow diagrams
- question: A Data Flow Diagram (DFD) primarily models:
- options:
  - A) The flow of data through a system
  - B) Class hierarchy
  - C) Hardware layout
  - D) Time sequence
- answer: A
- reasoning: A DFD shows how data flows through a system via processes, data stores, external entities and data flows. It focuses on data movement, not control flow or timing.
- tip: DFD = data flow (processes, stores, entities). Level 0 = context diagram (whole system as one process). DFD models data; flowcharts model control/logic.

### Q370
- chapter: 8
- topic: Agile/Scrum
- question: In Scrum, a fixed-length iteration is called a:
- options:
  - A) Phase
  - B) Sprint
  - C) Milestone
  - D) Release
- answer: B
- reasoning: A sprint is a time-boxed iteration (typically 1–4 weeks) in Scrum that produces a usable product increment, with planning, daily standups, a review and a retrospective.
- tip: Scrum sprint = time-boxed iteration (1-4 weeks). Roles: Product Owner, Scrum Master, Dev Team. Events: planning, standup, review, retrospective.

### Q371
- chapter: 8
- topic: Refactoring
- question: Refactoring code means:
- options:
  - A) Deleting code
  - B) Improving internal structure without changing external behavior
  - C) Adding new features
  - D) Fixing bugs only
- answer: B
- reasoning: Refactoring improves internal structure and readability (removing duplication, renaming, simplifying) without changing external behavior, reducing technical debt. Tests confirm behavior is unchanged.
- tip: Refactoring = improve internal structure, same external behavior. NOT adding features or fixing bugs. Always run tests after refactoring.

### Q372
- chapter: 8
- topic: UML diagrams
- question: Which UML diagram models the states of an object and transitions between them?
- options:
  - A) Class diagram
  - B) Sequence diagram
  - C) Use case diagram
  - D) State machine diagram
- answer: D
- reasoning: A state machine (statechart) diagram models the states an object can be in and the events/transitions between them — useful for objects with complex lifecycles (e.g., an order: Pending → Paid → Shipped).
- tip: State machine diagram = states + transitions (events). Good for complex lifecycles (orders, connections). Activity diagram = workflow/process flow (different).

### Q373
- chapter: 8
- topic: Technical debt
- question: Technical debt refers to:
- options:
  - A) Hardware costs
  - B) Money owed for software licenses
  - C) Cloud fees
  - D) The future cost of choosing a quick solution over a better one
- answer: D
- reasoning: Technical debt is the implied future rework cost of choosing an easy/quick solution now instead of a better approach. Like financial debt, it accrues "interest" until paid down via refactoring.
- tip: Technical debt = cost of quick-and-dirty now, paid later via harder maintenance. Reduce via refactoring, reviews, tests. Some debt is strategic; unmanaged debt cripples projects.

### Q374
- chapter: 8
- topic: Quality assurance
- question: A formal technical review (e.g., a code inspection) is a form of:
- options:
  - A) Dynamic testing
  - B) Static analysis/verification
  - C) Compilation
  - D) Deployment
- answer: B
- reasoning: A formal technical review examines artifacts (code, design, requirements) without executing them — a static verification technique that finds defects early. Dynamic testing requires running the software.
- tip: Static (no execution): reviews, inspections, walkthroughs, static analysis. Dynamic (execution): testing. Reviews find defects early and cheaply.

### Q375
- chapter: 8
- topic: Configuration management
- question: Software configuration management is primarily about:
- options:
  - A) Designing databases
  - B) Testing software
  - C) Controlling and tracking changes to software artifacts
  - D) Writing code faster
- answer: C
- reasoning: Software Configuration Management (SCM) systematically controls and tracks changes to artifacts (code, documents, configs) — version control, change control, build and release management. Git is a common SCM tool.
- tip: SCM = control/track changes (version control, change control, builds, releases). Tools: Git, SVN. Concepts: versioning, branching, baselines.

### Q376
- chapter: 8
- topic: OOAD
- question: In object-oriented analysis, a class diagram primarily shows:
- options:
  - A) Hardware nodes
  - B) Network packets
  - C) Time-ordered messages
  - D) Classes, their attributes/methods, and relationships
- answer: D
- reasoning: A class diagram is a structural UML diagram showing classes with their attributes and methods, and relationships like association, inheritance and aggregation between them.
- tip: Class diagram (structural): classes + attributes + methods + relationships (association, inheritance, aggregation, composition). The backbone of OO design.

### Q377
- chapter: 8
- topic: Design concepts
- question: Abstraction in software design means:
- options:
  - A) Hiding complexity and exposing only essential features
  - B) Removing all functions
  - C) Copying code
  - D) Showing all implementation details
- answer: A
- reasoning: Abstraction hides complex implementation details and exposes only the essential features/interface, reducing complexity and letting developers work at a higher level.
- tip: Abstraction = hide complexity, show essentials (interfaces, abstract classes). Encapsulation = bundle data + methods and restrict access. Related but distinct.

### Q378
- chapter: 8
- topic: Prototyping
- question: The prototyping model is most useful when:
- options:
  - A) There is no user
  - B) Requirements are unclear and need to be explored with the user
  - C) The project is trivial
  - D) Requirements are completely clear
- answer: B
- reasoning: The prototyping model builds a quick, partial version to clarify unclear or evolving requirements with the user, who provides feedback to refine them before full development.
- tip: Prototyping: build a quick model to clarify unclear requirements via user feedback. Throwaway vs evolutionary prototypes. Good when requirements are fuzzy.

### Q379
- chapter: 8
- topic: Testing techniques
- question: Boundary value analysis is a test design technique that focuses on:
- options:
  - A) Performance
  - B) Internal code paths
  - C) Random inputs
  - D) Values at the edges of input ranges
- answer: D
- reasoning: Boundary value analysis tests inputs at and around the edges of valid ranges (minimum, maximum, just inside/outside), where defects commonly occur. It is a black-box technique.
- tip: Boundary value analysis: test edges (min, max, just over/under). Equivalence partitioning: one value per input class. Both are black-box techniques.

### Q380
- chapter: 8
- topic: SDLC models
- question: In the V-model, testing activities are:
- options:
  - A) Planned in parallel with each corresponding development phase
  - B) Done before requirements
  - C) Skipped
  - D) Done only at the end
- answer: A
- reasoning: The V-model pairs each development phase with a corresponding testing phase (requirements↔acceptance, design↔system, etc.), planning tests early rather than only at the end like Waterfall.
- tip: V-model: each dev phase has a parallel test phase (requirements↔acceptance, design↔system, coding↔unit). Emphasizes early test planning.

### Q381
- chapter: 8
- topic: Inheritance
- question: In OOAD, an "is-a" relationship between classes is modeled by:
- options:
  - A) Association
  - B) Dependency
  - C) Aggregation
  - D) Inheritance (generalization)
- answer: D
- reasoning: An "is-a" relationship (e.g., a Dog is an Animal) is modeled by inheritance/generalization, where the subclass inherits from the superclass. A "has-a" relationship is aggregation/composition.
- tip: "is-a" → inheritance/generalization (Dog is an Animal). "has-a" → aggregation/composition (Car has an Engine). Match the phrase to the relationship.

### Q382
- chapter: 8
- topic: Software quality
- question: Which is an example of a software quality attribute?
- options:
  - A) Programming language popularity
  - B) Number of developers
  - C) Office location
  - D) Maintainability
- answer: D
- reasoning: Maintainability is a software quality attribute (along with reliability, usability, performance, portability, security). These describe how good the software is, not project logistics.
- tip: Quality attributes: reliability, maintainability, usability, performance, portability, security, scalability. These are non-functional/quality goals.

### Q383
- chapter: 8
- topic: Integration testing
- question: Testing the interfaces between combined modules is called:
- options:
  - A) Integration testing
  - B) Regression testing
  - C) Unit testing
  - D) Acceptance testing
- answer: A
- reasoning: Integration testing verifies that combined modules work together correctly, focusing on their interfaces. It follows unit testing and precedes system testing.
- tip: Integration testing: modules combined, interfaces checked. Approaches: top-down (stubs), bottom-up (drivers), big-bang, sandwich. Between unit and system testing.

### Q384
- chapter: 8
- topic: Regression testing
- question: Regression testing is performed to ensure that:
- options:
  - A) Existing functionality still works after changes
  - B) The database is empty
  - C) New code is fast
  - D) The UI looks good
- answer: A
- reasoning: Regression testing re-runs existing tests after changes (bug fixes, new features, refactoring) to confirm that previously working functionality has not broken. It is often automated.
- tip: Regression testing: re-test after changes to catch newly introduced breakage. Usually automated. Essential in continuous integration/agile workflows.

### Q385
- chapter: 8
- topic: Architecture
- question: A client-server architecture separates:
- options:
  - A) Service requesters (clients) from service providers (servers)
  - B) Hardware from software
  - C) Nothing
  - D) Code into functions
- answer: A
- reasoning: Client-server architecture separates clients (which request services) from servers (which provide them), communicating over a network. It centralizes resources and management on the server.
- tip: Client-server: clients request, servers provide (centralized). Peer-to-peer: nodes are equal (decentralized). 3-tier: presentation, logic, data layers.

### Q386
- chapter: 8
- topic: Encapsulation
- question: Encapsulation in OOP is achieved by:
- options:
  - A) Using global variables
  - B) Bundling data with methods and restricting direct access (data hiding)
  - C) Making all members public
  - D) Deleting methods
- answer: B
- reasoning: Encapsulation bundles data and the methods operating on it within a class and restricts direct access using access specifiers (private/protected) — also called data hiding.
- tip: Encapsulation = bundle data + methods + restrict access (data hiding via private/protected). Provides controlled access through public methods (getters/setters).

### Q387
- chapter: 8
- topic: Agile principles
- question: The Agile Manifesto values working software over:
- options:
  - A) Responding to change
  - B) Comprehensive documentation
  - C) Individuals and interactions
  - D) Customer collaboration
- answer: B
- reasoning: The Agile Manifesto values working software over comprehensive documentation (while still valuing documentation). Its four value pairs prioritize the former in each.
- tip: Agile Manifesto values: individuals/interactions > processes/tools; working software > documentation; customer collaboration > contracts; responding to change > following a plan.

### Q388
- chapter: 8
- topic: Polymorphism in design
- question: Polymorphism in OOAD allows:
- options:
  - A) No method overriding
  - B) Objects of different classes to be treated through a common interface
  - C) Faster compilation only
  - D) Only one method name in a program
- answer: B
- reasoning: Polymorphism lets objects of different classes be treated through a common interface/base type, with the correct method invoked based on the actual object — enabling flexible, extensible designs.
- tip: Polymorphism = many forms; treat different objects via a common interface. Overloading (compile-time) + overriding (runtime). Enables extensible design.

### Q389
- chapter: 8
- topic: Test-driven development
- question: In Test-Driven Development (TDD), tests are written:
- options:
  - A) Before writing the implementation code
  - B) Only by customers
  - C) Never
  - D) After the code is complete
- answer: A
- reasoning: In TDD you write a failing test first, then write the minimum code to pass it, then refactor — the "red-green-refactor" cycle. This drives design and ensures testability.
- tip: TDD cycle: red (write failing test) → green (make it pass) → refactor. Tests first, then code. Improves design and test coverage.

### Q390
- chapter: 8
- topic: Coupling types
- question: The loosest (best) form of coupling between modules is:
- options:
  - A) Content coupling
  - B) Common coupling
  - C) Data coupling
  - D) Control coupling
- answer: C
- reasoning: Data coupling (modules share only simple data through parameters) is the loosest and most desirable form. Content coupling (one module accesses another's internals) is the tightest and worst.
- tip: Coupling best→worst: data, stamp, control, external, common, content. Aim for data coupling. Content coupling (accessing internals) is the worst.

### Q391
- chapter: 8
- topic: Requirements engineering
- question: Requirements elicitation is the process of:
- options:
  - A) Testing the system
  - B) Deploying the system
  - C) Gathering requirements from stakeholders
  - D) Coding the system
- answer: C
- reasoning: Requirements elicitation gathers needs and constraints from stakeholders through interviews, surveys, observation, workshops and prototypes — the first step of requirements engineering.
- tip: Requirements engineering: elicitation (gather) → analysis → specification (SRS) → validation → management. Elicitation techniques: interviews, surveys, observation, prototyping.

### Q392
- chapter: 8
- topic: Design patterns
- question: The Observer design pattern is used to:
- options:
  - A) Build objects step by step
  - B) Notify multiple dependent objects when one object changes state
  - C) Convert interfaces
  - D) Create a single instance
- answer: B
- reasoning: The Observer pattern defines a one-to-many dependency so that when one object (subject) changes state, all its dependents (observers) are notified automatically — used in event systems and MVC.
- tip: Observer = one-to-many notification (subject notifies observers on change). Used in event handling, MVC, pub-sub. Singleton = one instance; Adapter = interface conversion.

### Q393
- chapter: 8
- topic: Big bang model
- question: The Big Bang model is characterized by:
- options:
  - A) Little planning, with effort and resources thrown together
  - B) Heavy upfront planning
  - C) Strict phase gates
  - D) Risk analysis each iteration
- answer: A
- reasoning: The Big Bang model involves almost no formal planning or process — resources and effort are combined and development proceeds, suitable only for very small or experimental projects with high risk.
- tip: Big Bang model: minimal planning, high risk, good only for tiny/experimental projects. Opposite of structured models like Waterfall or Spiral.

### Q394
- chapter: 8
- topic: Maintainability
- question: Which practice most improves software maintainability?
- options:
  - A) No comments
  - B) Global variables everywhere
  - C) Modular design with clear documentation
  - D) Long monolithic functions
- answer: C
- reasoning: Modular design (small, focused, loosely coupled modules) with clear documentation makes software easier to understand, modify and extend — improving maintainability. The other options harm it.
- tip: Maintainability boosters: modularity, low coupling/high cohesion, documentation, consistent style, tests. Killers: long functions, global state, no docs.

### Q395
- chapter: 8
- topic: System testing
- question: System testing evaluates:
- options:
  - A) The complete, integrated system against requirements
  - B) A single function
  - C) Only the database
  - D) Only the UI color
- answer: A
- reasoning: System testing tests the complete, integrated system as a whole against the specified requirements (functional and non-functional), typically by a QA team using black-box techniques.
- tip: System testing: whole integrated system vs requirements (black-box, QA). After integration testing, before acceptance. Covers functional + non-functional.

### Q396
- chapter: 8
- topic: Software process
- question: A CASE tool is used to:
- options:
  - A) Cook food
  - B) Support and automate software engineering activities
  - C) Replace developers entirely
  - D) Store only images
- answer: B
- reasoning: CASE (Computer-Aided Software Engineering) tools support and automate activities like requirements analysis, design (diagramming), code generation, testing and configuration management.
- tip: CASE tools = automate software engineering tasks (diagramming, code gen, testing, config management). Upper CASE (analysis/design) vs lower CASE (implementation/testing).

### Q397
- chapter: 8
- topic: Use case relationships
- question: In a use case diagram, the «include» relationship means a use case:
- options:
  - A) Replaces another
  - B) Always uses the behavior of another use case
  - C) Has no actor
  - D) Is optional
- answer: B
- reasoning: The «include» relationship means a base use case always incorporates the behavior of another (included) use case — used for common, mandatory sub-behavior (e.g., "Place Order" includes "Validate Payment"). «extend» is for optional behavior.
- tip: Use case relationships: «include» = always uses (mandatory common behavior). «extend» = optionally adds behavior (conditional). Generalization = inheritance of use cases.

### Q398
- chapter: 8
- topic: Reliability metrics
- question: MTBF (Mean Time Between Failures) is a measure of:
- options:
  - A) Cost
  - B) Usability
  - C) Speed
  - D) Reliability
- answer: D
- reasoning: MTBF (Mean Time Between Failures) is a reliability metric indicating the average time a system operates before failing. Higher MTBF means greater reliability.
- tip: Reliability metrics: MTBF (mean time between failures, higher = better), MTTR (mean time to repair, lower = better), MTTF (mean time to failure). Availability = MTBF/(MTBF+MTTR).

### Q399
- chapter: 8
- topic: Architecture patterns
- question: The MVC architectural pattern separates an application into:
- options:
  - A) Model, View, Controller
  - B) Main, Variable, Class
  - C) Method, Value, Constant
  - D) Module, Version, Code
- answer: A
- reasoning: MVC (Model-View-Controller) separates data/business logic (Model), the user interface (View), and input handling/coordination (Controller), improving modularity and testability.
- tip: MVC: Model (data/logic), View (UI), Controller (input/coordination). Separates concerns. Variants: MVP, MVVM. Common in web and GUI frameworks.

### Q400
- chapter: 8
- topic: Software characteristics
- question: Unlike hardware, software:
- options:
  - A) Wears out physically over time
  - B) Does not wear out but can deteriorate due to changes
  - C) Is always defect-free
  - D) Cannot be copied
- answer: B
- reasoning: Software does not physically wear out like hardware; instead it can "deteriorate" as repeated changes introduce defects and increase complexity over time (its failure curve differs from hardware's bathtub curve).
- tip: Software doesn't wear out (no physical decay) but deteriorates via changes (defects, complexity). Hardware follows a bathtub failure curve; software's rises with modifications.

# CHAPTER 9 — Artificial Intelligence & Neural Networks (50)

### Q401
- chapter: 9
- topic: AI fundamentals
- question: The test proposed to judge whether a machine exhibits intelligent behavior indistinguishable from a human is the:
- options:
  - A) Boolean test
  - B) Turing test
  - C) Logic test
  - D) Loop test
- answer: B
- reasoning: The Turing test (Alan Turing, 1950) judges a machine intelligent if a human evaluator cannot reliably distinguish its text responses from a human's. It tests behavior, not internal understanding.
- tip: Turing test = behavioral test of machine intelligence (can't tell machine from human). The Chinese Room argument (Searle) challenges whether it proves real understanding.

### Q402
- chapter: 9
- topic: Search algorithms
- question: Which search strategy uses a heuristic function to guide its search?
- options:
  - A) Depth-first search
  - B) Uniform cost search
  - C) A* search
  - D) Breadth-first search
- answer: C
- reasoning: A* search uses f(n) = g(n) + h(n), combining the actual cost so far g(n) with a heuristic estimate h(n) to the goal, guiding it efficiently toward the goal. BFS/DFS are uninformed.
- tip: Informed (heuristic) search: A*, greedy best-first. Uninformed: BFS, DFS, UCS. A*: f(n)=g(n)+h(n). Optimal if h is admissible (never overestimates).

### Q403
- chapter: 9
- topic: Heuristics
- question: An admissible heuristic is one that:
- options:
  - A) Always overestimates the cost to the goal
  - B) Ignores the goal
  - C) Is always zero
  - D) Never overestimates the cost to the goal
- answer: D
- reasoning: An admissible heuristic never overestimates the true cost to reach the goal (it is optimistic). This property guarantees A* finds an optimal solution.
- tip: Admissible heuristic: never overestimates → A* is optimal. Consistent (monotonic) heuristic: stronger condition (also admissible). Straight-line distance is a classic admissible heuristic.

### Q404
- chapter: 9
- topic: Knowledge representation
- question: In propositional logic, the statement "A AND B" is true only when:
- options:
  - A) Either A or B is true
  - B) Neither is true
  - C) A is false
  - D) Both A and B are true
- answer: D
- reasoning: A conjunction (A ∧ B) is true only when both A and B are true. This is the basis of logical inference in knowledge-based AI systems.
- tip: AND (∧): true only if both true. OR (∨): true if at least one true. NOT (¬): inverts. Implication (→): false only when true→false.

### Q405
- chapter: 9
- topic: Expert systems
- question: An expert system's component that contains domain facts and rules is the:
- options:
  - A) Inference engine
  - B) User interface
  - C) Knowledge base
  - D) Working memory
- answer: C
- reasoning: The knowledge base stores the domain's facts and rules (often IF-THEN). The inference engine applies these rules to draw conclusions. Together they form the core of an expert system.
- tip: Expert system: knowledge base (facts + rules) + inference engine (applies rules) + UI. MYCIN, DENDRAL are classic examples. Rule-based reasoning.

### Q406
- chapter: 9
- topic: Inference methods
- question: Reasoning that starts from known facts and applies rules to reach a goal is called:
- options:
  - A) Hill climbing
  - B) Random search
  - C) Forward chaining
  - D) Backward chaining
- answer: C
- reasoning: Forward chaining is data-driven: it starts from known facts and applies rules to derive new facts until the goal is reached. Backward chaining is goal-driven, starting from the goal and working back to facts.
- tip: Forward chaining = data-driven (facts → goal). Backward chaining = goal-driven (goal → facts). Forward for monitoring; backward for diagnosis/queries.

### Q407
- chapter: 9
- topic: Neural networks
- question: The basic unit of an artificial neural network is the:
- options:
  - A) Bit
  - B) Neuron (perceptron)
  - C) Register
  - D) Gate
- answer: B
- reasoning: The artificial neuron (perceptron) is the basic unit: it computes a weighted sum of inputs plus a bias, then applies an activation function to produce an output.
- tip: Artificial neuron: output = activation(Σ wᵢxᵢ + bias). Inspired by biological neurons. Networks stack many neurons in layers.

### Q408
- chapter: 9
- topic: Activation functions
- question: Which activation function outputs values between 0 and 1?
- options:
  - A) Linear
  - B) Sigmoid
  - C) ReLU
  - D) Tanh
- answer: B
- reasoning: The sigmoid function σ(x) = 1/(1+e⁻ˣ) squashes any input to the range (0, 1), useful for probabilities/binary output. Tanh outputs (−1, 1); ReLU outputs max(0, x).
- tip: Sigmoid: (0,1), good for probabilities, suffers vanishing gradient. Tanh: (−1,1). ReLU: max(0,x), fast, default for hidden layers. Softmax: multi-class probabilities.

### Q409
- chapter: 9
- topic: Learning algorithms
- question: The algorithm used to train multilayer neural networks by propagating errors backward is:
- options:
  - A) Backpropagation
  - B) Clustering
  - C) Pruning
  - D) Forward propagation
- answer: A
- reasoning: Backpropagation computes the gradient of the loss with respect to each weight by propagating the error backward through the network (chain rule), then updates weights via gradient descent.
- tip: Backpropagation = compute gradients backward (chain rule) + gradient descent updates weights. The core training algorithm for deep neural networks.

### Q410
- chapter: 9
- topic: Machine learning types
- question: Learning from labeled training data is called:
- options:
  - A) Reinforcement learning
  - B) Deep learning
  - C) Supervised learning
  - D) Unsupervised learning
- answer: C
- reasoning: Supervised learning trains on labeled data (input-output pairs) to learn a mapping for prediction (classification or regression). Unsupervised learning uses unlabeled data to find structure.
- tip: Supervised: labeled data (classification, regression). Unsupervised: unlabeled (clustering, dimensionality reduction). Reinforcement: reward-based (agent learns by trial).

### Q411
- chapter: 9
- topic: Machine learning types
- question: Grouping similar data points without labels is an example of:
- options:
  - A) Clustering
  - B) Reinforcement
  - C) Classification
  - D) Regression
- answer: A
- reasoning: Clustering (e.g., K-means) is an unsupervised technique that groups similar unlabeled data points. Classification is supervised (predicts labels); regression predicts continuous values.
- tip: Clustering = unsupervised grouping (K-means, hierarchical, DBSCAN). Classification = supervised labels. Regression = supervised continuous values.

### Q412
- chapter: 9
- topic: Reinforcement learning
- question: In reinforcement learning, an agent learns by:
- options:
  - A) Receiving rewards or penalties for actions
  - B) Using labeled data
  - C) Copying a teacher
  - D) Grouping data
- answer: A
- reasoning: A reinforcement learning agent interacts with an environment, taking actions and receiving rewards/penalties, learning a policy that maximizes cumulative reward over time (trial and error).
- tip: RL: agent + environment + states + actions + rewards. Goal: maximize cumulative reward (policy). Examples: game AI (AlphaGo), robotics. Q-learning is a classic method.

### Q413
- chapter: 9
- topic: Game playing
- question: The minimax algorithm is used in:
- options:
  - A) Image compression
  - B) Sorting
  - C) Two-player game decision making
  - D) Clustering
- answer: C
- reasoning: Minimax is used in two-player zero-sum games (chess, tic-tac-toe): one player maximizes the score while the opponent minimizes it, exploring the game tree to choose the best move.
- tip: Minimax: two-player zero-sum games (MAX vs MIN). Alpha-beta pruning speeds it up by skipping branches that can't affect the result.

### Q414
- chapter: 9
- topic: Optimization
- question: Alpha-beta pruning improves minimax by:
- options:
  - A) Ignoring the opponent
  - B) Randomizing moves
  - C) Eliminating branches that cannot affect the final decision
  - D) Adding more branches
- answer: C
- reasoning: Alpha-beta pruning skips evaluating branches that cannot change the final minimax decision, drastically reducing the number of nodes explored without affecting the result.
- tip: Alpha-beta pruning: prune branches that won't change the minimax result (same answer, faster). With perfect ordering, it roughly doubles the searchable depth.

### Q415
- chapter: 9
- topic: Neural network structure
- question: The layer of a neural network between input and output layers is called the:
- options:
  - A) Hidden layer
  - B) Bias layer
  - C) Visible layer
  - D) Output layer
- answer: A
- reasoning: Hidden layers sit between the input and output layers and learn intermediate representations/features. Deep networks have many hidden layers.
- tip: NN layers: input → hidden(s) → output. Hidden layers learn features. "Deep" learning = many hidden layers. More layers = more abstraction capacity.

### Q416
- chapter: 9
- topic: Overfitting
- question: Overfitting in machine learning means the model:
- options:
  - A) Performs poorly on training data
  - B) Has too few parameters
  - C) Is too simple
  - D) Memorizes training data but generalizes poorly to new data
- answer: D
- reasoning: Overfitting occurs when a model learns the training data (including noise) too well but fails to generalize to unseen data. It is reduced by regularization, more data, dropout and cross-validation.
- tip: Overfitting: great on training, poor on test (memorized noise). Underfitting: poor on both (too simple). Fix overfitting: regularization, dropout, more data, early stopping.

### Q417
- chapter: 9
- topic: Gradient descent
- question: Gradient descent is an algorithm for:
- options:
  - A) Encrypting data
  - B) Searching a tree
  - C) Sorting data
  - D) Minimizing a loss function by updating parameters
- answer: D
- reasoning: Gradient descent minimizes a loss function by iteratively moving parameters in the direction of the negative gradient (steepest descent), scaled by a learning rate.
- tip: Gradient descent: update weights = weights − learning_rate × gradient. Variants: batch, stochastic (SGD), mini-batch. Learning rate too high → diverge; too low → slow.

### Q418
- chapter: 9
- topic: Learning rate
- question: If the learning rate in gradient descent is too high, the training may:
- options:
  - A) Ignore the data
  - B) Overshoot the minimum and diverge
  - C) Converge faster always
  - D) Stop immediately
- answer: B
- reasoning: A learning rate that is too high causes large parameter updates that overshoot the minimum and may cause the loss to oscillate or diverge. Too low makes training very slow.
- tip: Learning rate: too high → overshoot/diverge; too low → slow convergence. Tune it carefully; adaptive optimizers (Adam) help. A key hyperparameter.

### Q419
- chapter: 9
- topic: Logic
- question: In first-order (predicate) logic, the symbol ∀ means:
- options:
  - A) And
  - B) There exists
  - C) Implies
  - D) For all
- answer: D
- reasoning: ∀ is the universal quantifier meaning "for all". ∃ is the existential quantifier meaning "there exists". First-order logic extends propositional logic with quantifiers and predicates.
- tip: ∀ = for all (universal). ∃ = there exists (existential). First-order logic adds predicates + quantifiers over objects, more expressive than propositional logic.

### Q420
- chapter: 9
- topic: Search properties
- question: A search algorithm is "complete" if it:
- options:
  - A) Always runs fast
  - B) Finds only one node
  - C) Always finds a solution if one exists
  - D) Uses no memory
- answer: C
- reasoning: Completeness means the algorithm is guaranteed to find a solution if one exists. Optimality means it finds the best (lowest-cost) solution. BFS is complete; DFS is not (can go infinite).
- tip: Completeness: finds a solution if one exists. Optimality: finds the best solution. BFS: complete + optimal (unit cost). DFS: not complete (infinite paths).

### Q421
- chapter: 9
- topic: Perceptron
- question: A single-layer perceptron can only solve problems that are:
- options:
  - A) Non-linear
  - B) Linearly separable
  - C) Recursive
  - D) Random
- answer: B
- reasoning: A single-layer perceptron can only classify linearly separable data (it draws a single linear boundary). It famously cannot solve XOR, which requires a multilayer network.
- tip: Single-layer perceptron: only linearly separable problems (can't do XOR). Multilayer perceptron (with hidden layers) solves non-linear problems like XOR.

### Q422
- chapter: 9
- topic: Deep learning
- question: Convolutional Neural Networks (CNNs) are especially effective for:
- options:
  - A) Routing
  - B) Text sorting
  - C) Image recognition
  - D) Database queries
- answer: C
- reasoning: CNNs use convolutional layers that detect local spatial features (edges, textures, shapes) with shared weights, making them highly effective for image recognition and computer vision.
- tip: CNN: images/vision (convolution + pooling, detects spatial features). RNN/LSTM: sequences/time series/text. Transformers: modern NLP. Match architecture to data type.

### Q423
- chapter: 9
- topic: Recurrent networks
- question: Recurrent Neural Networks (RNNs) are designed to handle:
- options:
  - A) Sorting
  - B) Encryption
  - C) Static images only
  - D) Sequential/time-series data
- answer: D
- reasoning: RNNs have loops/connections that maintain a hidden state across time steps, allowing them to process sequential data (text, speech, time series) where order matters. LSTMs/GRUs address their vanishing-gradient issue.
- tip: RNN: sequential data (text, speech, time series), maintains memory of previous inputs. LSTM/GRU fix vanishing gradients for long sequences.

### Q424
- chapter: 9
- topic: Loss functions
- question: For a regression problem, a common loss function is:
- options:
  - A) Mean Squared Error (MSE)
  - B) Hinge loss
  - C) Accuracy
  - D) Cross-entropy
- answer: A
- reasoning: Mean Squared Error (average of squared differences between predictions and actual values) is the standard loss for regression. Cross-entropy is standard for classification.
- tip: Regression loss: MSE, MAE. Classification loss: cross-entropy (log loss), hinge (SVM). Choose loss by task: continuous → MSE, categories → cross-entropy.

### Q425
- chapter: 9
- topic: Search algorithms
- question: Hill climbing can get stuck at a:
- options:
  - A) Local maximum
  - B) Root node
  - C) Goal node
  - D) Global maximum
- answer: A
- reasoning: Hill climbing always moves to a better neighbor, so it can get trapped at a local maximum, plateau, or ridge without reaching the global optimum. Simulated annealing and random restarts help escape.
- tip: Hill climbing: greedy local search, gets stuck at local maxima/plateaus/ridges. Escapes: random restart, simulated annealing, stochastic hill climbing.

### Q426
- chapter: 9
- topic: Bias in neural networks
- question: The bias term in a neuron allows the activation function to be:
- options:
  - A) Removed
  - B) Always zero
  - C) Shifted (not forced through the origin)
  - D) Random
- answer: C
- reasoning: The bias lets the neuron shift its activation function left or right, so the decision boundary need not pass through the origin — increasing the model's flexibility to fit data.
- tip: Bias = shifts activation (like the intercept in y = mx + b). Without bias, boundaries must pass through the origin. Weights set slope; bias sets offset.

### Q427
- chapter: 9
- topic: Knowledge representation
- question: A semantic network represents knowledge using:
- options:
  - A) Pixels
  - B) Nodes (concepts) and links (relationships)
  - C) Only numbers
  - D) Binary code only
- answer: B
- reasoning: A semantic network represents knowledge as a graph of nodes (concepts/objects) connected by labeled links (relationships like "is-a", "has-a"), enabling inheritance and association-based reasoning.
- tip: Semantic network: nodes (concepts) + labeled links (relationships). Supports "is-a" inheritance. Other KR schemes: frames, rules, logic, ontologies.

### Q428
- chapter: 9
- topic: Fuzzy logic
- question: Fuzzy logic differs from classical logic by allowing:
- options:
  - A) Only true or false values
  - B) Degrees of truth between 0 and 1
  - C) Only integers
  - D) No values
- answer: B
- reasoning: Fuzzy logic allows partial truth — values between 0 and 1 (e.g., "somewhat hot") — rather than strict true/false, useful for reasoning with vague or imprecise concepts (control systems, appliances).
- tip: Fuzzy logic: degrees of truth (0 to 1), handles vagueness ("warm", "tall"). Used in control systems (washing machines, AC). Classical/Boolean logic: only 0 or 1.

### Q429
- chapter: 9
- topic: Genetic algorithms
- question: Genetic algorithms are inspired by:
- options:
  - A) Natural selection and evolution
  - B) Logic gates
  - C) Sorting networks
  - D) Neural connections
- answer: A
- reasoning: Genetic algorithms mimic natural evolution — using selection, crossover (recombination) and mutation on a population of candidate solutions to evolve better ones over generations. They are used for optimization.
- tip: Genetic algorithm: evolution-inspired optimization (selection, crossover, mutation, fitness). Population evolves toward better solutions. A metaheuristic for hard search problems.

### Q430
- chapter: 9
- topic: NLP
- question: Natural Language Processing (NLP) deals with:
- options:
  - A) Circuit design
  - B) Image rendering
  - C) Network routing
  - D) Interaction between computers and human language
- answer: D
- reasoning: NLP enables computers to understand, interpret and generate human language — covering tasks like translation, sentiment analysis, chatbots, summarization and speech recognition.
- tip: NLP: computers + human language (translation, sentiment, chatbots, summarization). Tasks: tokenization, parsing, NER. Modern NLP uses transformers (BERT, GPT).

### Q431
- chapter: 9
- topic: Search strategies
- question: Breadth-first search is guaranteed to find the shortest path when:
- options:
  - A) Never
  - B) The graph is weighted
  - C) All edges have equal cost
  - D) Edge costs vary widely
- answer: C
- reasoning: BFS finds the shortest path (fewest edges) when all edges have equal cost, because it explores nodes level by level. For varying edge costs, use Uniform Cost Search or Dijkstra.
- tip: BFS: shortest path only for unit/equal edge costs. Weighted graphs → UCS/Dijkstra. BFS uses a queue; UCS uses a priority queue.

### Q432
- chapter: 9
- topic: Training data splits
- question: The dataset used to tune hyperparameters (separate from training and final testing) is the:
- options:
  - A) Training set
  - B) Test set
  - C) Validation set
  - D) Production set
- answer: C
- reasoning: The validation set is used during development to tune hyperparameters and select models, separate from the training set (fits parameters) and the test set (final unbiased evaluation).
- tip: Splits: training (fit parameters), validation (tune hyperparameters/select model), test (final unbiased evaluation). Never tune on the test set.

### Q433
- chapter: 9
- topic: Confusion matrix
- question: In classification, precision is defined as:
- options:
  - A) TN / (TN + FP)
  - B) TP / (TP + FP)
  - C) TP / (TP + FN)
  - D) (TP + TN) / total
- answer: B
- reasoning: Precision = TP/(TP+FP) — of all predicted positives, how many were actually positive. Recall = TP/(TP+FN) — of all actual positives, how many were found. Accuracy = (TP+TN)/total.
- tip: Precision = TP/(TP+FP) (predicted-positive correctness). Recall = TP/(TP+FN) (actual-positive coverage). F1 = harmonic mean of both. Accuracy misleads on imbalanced data.

### Q434
- chapter: 9
- topic: Agents
- question: A rational agent in AI is one that:
- options:
  - A) Copies humans exactly
  - B) Never acts
  - C) Acts to maximize its expected performance measure
  - D) Acts randomly
- answer: C
- reasoning: A rational agent selects actions that maximize its expected performance measure given its percepts and knowledge. Rationality is about doing the "right thing" to achieve goals, not about being human-like.
- tip: Rational agent: maximizes expected performance measure given percepts + knowledge. PEAS: Performance, Environment, Actuators, Sensors. Rationality ≠ omniscience.

### Q435
- chapter: 9
- topic: Deep learning concepts
- question: The "vanishing gradient" problem mainly affects:
- options:
  - A) Linear regression
  - B) Decision trees
  - C) Deep networks with certain activation functions (e.g., sigmoid)
  - D) Shallow networks
- answer: C
- reasoning: In deep networks, gradients can shrink toward zero as they propagate back through many layers (especially with sigmoid/tanh), so early layers barely learn. ReLU activations, residual connections and batch normalization mitigate it.
- tip: Vanishing gradient: gradients shrink through deep layers (sigmoid/tanh), early layers stop learning. Fixes: ReLU, residual/skip connections (ResNet), batch norm, LSTM gates.

### Q436
- chapter: 9
- topic: Knowledge inference
- question: Backward chaining is most suitable for:
- options:
  - A) Answering a specific query or diagnosis
  - B) Rendering graphics
  - C) Monitoring continuous sensor data
  - D) Sorting numbers
- answer: A
- reasoning: Backward chaining is goal-driven, starting from a hypothesis/query and working back to find supporting facts — ideal for diagnosis and answering specific questions (e.g., medical expert systems).
- tip: Backward chaining: goal-driven (start from query/goal), good for diagnosis and Q&A. Forward chaining: data-driven, good for monitoring/control. Prolog uses backward chaining.

### Q437
- chapter: 9
- topic: Regularization
- question: Dropout in neural networks is used to:
- options:
  - A) Reduce overfitting by randomly deactivating neurons during training
  - B) Speed up the GPU
  - C) Add more layers
  - D) Increase learning rate
- answer: A
- reasoning: Dropout randomly "drops" (deactivates) a fraction of neurons during each training step, preventing co-adaptation and reducing overfitting — acting like training an ensemble of sub-networks.
- tip: Dropout: randomly deactivate neurons during training → reduces overfitting (regularization). Disabled at inference. Other regularizers: L1/L2, early stopping, data augmentation.

### Q438
- chapter: 9
- topic: AI problem solving
- question: A "state space" in AI problem solving refers to:
- options:
  - A) Disk storage
  - B) The set of all possible states reachable from the initial state
  - C) The output layer
  - D) Computer RAM
- answer: B
- reasoning: The state space is the set of all states reachable from the initial state by applying actions. Search algorithms explore this space to find a path from the initial state to a goal state.
- tip: State space = all reachable states (nodes) + actions (edges). Search = finding a path from initial to goal state. Components: initial state, actions, goal test, path cost.

### Q439
- chapter: 9
- topic: Supervised algorithms
- question: The K-Nearest Neighbors (KNN) algorithm classifies a point based on:
- options:
  - A) Random assignment
  - B) Clustering only
  - C) A single global rule
  - D) The majority class among its K closest neighbors
- answer: D
- reasoning: KNN classifies a new point by majority vote among its K nearest training points (by distance). It is a simple, lazy (no explicit training) instance-based method; the choice of K and distance metric matters.
- tip: KNN: classify by majority of K nearest neighbors. Lazy learner (no training phase), instance-based. Small K → noisy; large K → oversmoothed. Needs feature scaling.

### Q440
- chapter: 9
- topic: Decision trees
- question: A decision tree splits data at each node to:
- options:
  - A) Add noise
  - B) Maximize randomness
  - C) Increase information gain / reduce impurity
  - D) Encrypt data
- answer: C
- reasoning: A decision tree chooses splits that maximize information gain (reduce entropy) or minimize Gini impurity, separating classes as cleanly as possible at each node. Trees are interpretable but can overfit.
- tip: Decision tree: split on highest information gain (entropy) or lowest Gini impurity. Interpretable but overfits (prune or use Random Forests). Random Forest = ensemble of trees.

### Q441
- chapter: 9
- topic: Neural network output
- question: The softmax function is typically used in the output layer for:
- options:
  - A) Sorting
  - B) Image filtering
  - C) Multi-class classification (producing a probability distribution)
  - D) Binary regression
- answer: C
- reasoning: Softmax converts a vector of scores into a probability distribution (values in (0,1) summing to 1) over multiple classes, making it the standard output activation for multi-class classification.
- tip: Softmax: multi-class output → probability distribution (sums to 1). Sigmoid: binary/multi-label output. Pair softmax with cross-entropy loss.

### Q442
- chapter: 9
- topic: Constraint satisfaction
- question: The map-coloring problem is a classic example of a:
- options:
  - A) Regression problem
  - B) Clustering problem
  - C) Sorting problem
  - D) Constraint satisfaction problem (CSP)
- answer: D
- reasoning: Map coloring (color regions so no two adjacent regions share a color, using a limited palette) is a constraint satisfaction problem: variables (regions), domains (colors) and constraints (adjacent ≠ same color).
- tip: CSP: variables + domains + constraints (map coloring, Sudoku, scheduling). Solved by backtracking + constraint propagation (arc consistency, forward checking).

### Q443
- chapter: 9
- topic: Uncertainty
- question: Bayes' theorem is used in AI to:
- options:
  - A) Sort data
  - B) Compile code
  - C) Render graphics
  - D) Update probabilities based on new evidence
- answer: D
- reasoning: Bayes' theorem, P(H|E) = P(E|H)·P(H)/P(E), updates the probability of a hypothesis given new evidence — the foundation of probabilistic reasoning, Naive Bayes classifiers and Bayesian networks.
- tip: Bayes: P(H|E) = P(E|H)P(H)/P(E). Update belief with evidence. Powers Naive Bayes (spam filters) and Bayesian networks. Posterior ∝ likelihood × prior.

### Q444
- chapter: 9
- topic: Ensemble methods
- question: A Random Forest is an ensemble of:
- options:
  - A) Support vector machines
  - B) Clusters
  - C) Decision trees
  - D) Neural networks
- answer: C
- reasoning: A Random Forest combines many decision trees (trained on random data/feature subsets) and aggregates their predictions (majority vote or average), reducing overfitting and improving accuracy over a single tree.
- tip: Random Forest: ensemble of decision trees (bagging + random features), votes/averages. Reduces overfitting vs a single tree. Boosting (XGBoost) is another ensemble approach.

### Q445
- chapter: 9
- topic: Search comparison
- question: Compared to BFS, depth-first search generally uses:
- options:
  - A) The same memory
  - B) Less memory
  - C) More memory
  - D) No memory
- answer: B
- reasoning: DFS uses less memory — it only stores the current path (O(depth)) — while BFS must store an entire frontier level (O(branching^depth)). However, DFS is not complete and may not find the shortest path.
- tip: DFS: low memory O(depth), not complete/optimal. BFS: high memory O(b^d), complete + optimal (unit cost). IDDFS combines DFS memory with BFS completeness.

### Q446
- chapter: 9
- topic: Learning paradigms
- question: Semi-supervised learning uses:
- options:
  - A) No data
  - B) Only rewards
  - C) A small amount of labeled data with a large amount of unlabeled data
  - D) Only labeled data
- answer: C
- reasoning: Semi-supervised learning combines a small labeled dataset with a large unlabeled one, leveraging the unlabeled data's structure to improve learning when labels are expensive to obtain.
- tip: Semi-supervised: few labeled + many unlabeled (labels are costly). Between supervised (all labeled) and unsupervised (none). Useful in image/text tasks.

### Q447
- chapter: 9
- topic: Perceptron learning
- question: The weights in a perceptron are updated based on the:
- options:
  - A) Input size only
  - B) Error between predicted and actual output
  - C) Random numbers only
  - D) Number of layers
- answer: B
- reasoning: The perceptron learning rule updates weights in proportion to the error (actual − predicted) times the input, nudging the model toward correct classification over iterations.
- tip: Perceptron update: w = w + learning_rate × (target − output) × input. Error-driven. Converges for linearly separable data (perceptron convergence theorem).

### Q448
- chapter: 9
- topic: Computer vision
- question: Pooling layers in a CNN are used to:
- options:
  - A) Encrypt the image
  - B) Reduce spatial dimensions (downsampling) and computation
  - C) Increase image size
  - D) Add color
- answer: B
- reasoning: Pooling layers (e.g., max pooling) downsample feature maps, reducing spatial dimensions and computation while providing translation invariance and helping control overfitting.
- tip: Pooling (max/average): downsamples feature maps → less computation, translation invariance. Convolution extracts features; pooling shrinks them. Common: 2×2 max pooling.

### Q449
- chapter: 9
- topic: AI categories
- question: A system that can perform any intellectual task a human can is referred to as:
- options:
  - A) Expert system
  - B) Rule engine
  - C) General AI (AGI)
  - D) Narrow AI
- answer: C
- reasoning: Artificial General Intelligence (AGI) refers to a hypothetical system matching human-level ability across any intellectual task. Current AI is Narrow (specialized for specific tasks like image recognition or translation).
- tip: Narrow AI: specialized (today's AI — vision, NLP). General AI (AGI): human-level across all tasks (hypothetical). Super AI: beyond human (theoretical).

### Q450
- chapter: 9
- topic: Training concepts
- question: One complete pass of the entire training dataset through a neural network is called an:
- options:
  - A) Batch
  - B) Epoch
  - C) Iteration
  - D) Layer
- answer: B
- reasoning: An epoch is one full pass through the entire training dataset. A batch is a subset processed at once; an iteration is one batch update. Training usually runs many epochs.
- tip: Epoch = one full pass over all data. Batch = subset per update. Iteration = one batch step. Iterations per epoch = dataset size / batch size.

# CHAPTER 10 — Project Planning, Design & Implementation (50)

### Q451
- chapter: 10
- topic: Engineering economics
- question: In project evaluation, NPV stands for:
- options:
  - A) New Project Variable
  - B) Nominal Price Value
  - C) Net Present Value
  - D) Net Project Value
- answer: C
- reasoning: NPV (Net Present Value) is the sum of all future cash flows discounted to present value, minus the initial investment. It measures a project's profitability in today's money.
- tip: NPV = Σ(cash flow / (1+r)ⁿ) − initial cost. NPV > 0 → accept; NPV < 0 → reject. Accounts for the time value of money.

### Q452
- chapter: 10
- topic: Investment decision
- question: A project is generally considered acceptable when its NPV is:
- options:
  - A) Negative
  - B) Positive
  - C) Equal to the interest rate
  - D) Zero
- answer: B
- reasoning: A positive NPV means the project's discounted returns exceed its costs, adding value, so it is acceptable. A negative NPV means it destroys value and should be rejected.
- tip: NPV decision: positive → accept (profitable), negative → reject, zero → indifferent (breaks even). Higher NPV is better when comparing projects.

### Q453
- chapter: 10
- topic: Engineering economics
- question: The discount rate at which NPV becomes zero is the:
- options:
  - A) Tax rate
  - B) Inflation rate
  - C) Internal Rate of Return (IRR)
  - D) Interest rate
- answer: C
- reasoning: The Internal Rate of Return (IRR) is the discount rate that makes NPV equal to zero. A project is acceptable if its IRR exceeds the required rate of return (cost of capital).
- tip: IRR = discount rate where NPV = 0. Accept if IRR > required rate (cost of capital). Higher IRR = more attractive. Compare against the hurdle rate.

### Q454
- chapter: 10
- topic: Benefit-cost analysis
- question: A project is economically justified when its Benefit-Cost Ratio (BCR) is:
- options:
  - A) Negative
  - B) Equal to 0
  - C) Less than 1
  - D) Greater than 1
- answer: D
- reasoning: A BCR greater than 1 means the present value of benefits exceeds the present value of costs, so the project is economically justified. BCR < 1 means costs outweigh benefits.
- tip: BCR = PV of benefits / PV of costs. BCR > 1 → accept (benefits exceed costs). BCR < 1 → reject. BCR = 1 → break-even.

### Q455
- chapter: 10
- topic: PERT/CPM
- question: In CPM, the critical path is the:
- options:
  - A) Cheapest path
  - B) Path with the most activities
  - C) Shortest path through the network
  - D) Longest path determining the minimum project duration
- answer: D
- reasoning: The critical path is the longest path through the project network; its length sets the minimum project completion time. Any delay on it delays the whole project.
- tip: Critical path = longest path = minimum project duration. Activities on it have ZERO float/slack. Delaying any critical activity delays the project.

### Q456
- chapter: 10
- topic: PERT/CPM
- question: Activities on the critical path have a total float (slack) of:
- options:
  - A) Maximum
  - B) Infinite
  - C) Negative
  - D) Zero
- answer: D
- reasoning: Critical-path activities have zero float — there is no spare time, so any delay directly delays the project. Non-critical activities have positive float (can be delayed without affecting the finish).
- tip: Critical path activities: zero float/slack. Float = latest start − earliest start. Non-critical activities have float > 0. Zero float identifies the critical path.

### Q457
- chapter: 10
- topic: PERT
- question: The PERT expected time formula for an activity is:
- options:
  - A) (a × m × b)
  - B) (a + m + b) / 3
  - C) (a + b) / 2
  - D) (a + 4m + b) / 6
- answer: D
- reasoning: PERT estimates expected time as tₑ = (a + 4m + b)/6, a weighted average of optimistic (a), most likely (m, weighted 4×) and pessimistic (b) estimates — a beta distribution approximation.
- tip: PERT expected time = (a + 4m + b)/6 (optimistic + 4×most likely + pessimistic). Variance = ((b − a)/6)². PERT handles uncertainty; CPM uses single time estimates.

### Q458
- chapter: 10
- topic: Project scheduling
- question: A Gantt chart is primarily used to show:
- options:
  - A) Organizational hierarchy
  - B) Cost breakdown
  - C) Network dependencies only
  - D) Project tasks against a timeline (schedule)
- answer: D
- reasoning: A Gantt chart is a horizontal bar chart showing project tasks against a calendar timeline, displaying start/end dates, durations and overlaps. It is simple and widely used for scheduling.
- tip: Gantt chart: bars = tasks on a timeline (schedule, progress). Easy to read. Network diagrams (PERT/CPM) show dependencies/critical path better. Often used together.

### Q459
- chapter: 10
- topic: PERT vs CPM
- question: The main difference between PERT and CPM is that PERT is:
- options:
  - A) Not a scheduling tool
  - B) Deterministic (single time estimate)
  - C) Used only for cost
  - D) Probabilistic (three time estimates)
- answer: D
- reasoning: PERT is probabilistic, using three time estimates (optimistic, most likely, pessimistic) to handle uncertainty — suited to R&D/novel projects. CPM is deterministic with single time estimates, suited to well-known activities.
- tip: PERT: probabilistic (3 estimates), uncertain/novel projects, time-focused. CPM: deterministic (1 estimate), routine projects, time-cost trade-offs. Both find the critical path.

### Q460
- chapter: 10
- topic: Depreciation
- question: In the straight-line method, annual depreciation is:
- options:
  - A) Highest in the first year
  - B) Constant each year
  - C) Zero
  - D) Different each year
- answer: B
- reasoning: Straight-line depreciation spreads the depreciable cost evenly, giving the same amount each year: (cost − salvage value) / useful life. It is the simplest method.
- tip: Straight-line depreciation = (cost − salvage)/life, constant each year. Declining balance / sum-of-years' digits = accelerated (more early). Straight-line is simplest.

### Q461
- chapter: 10
- topic: Interest
- question: Simple interest is calculated on:
- options:
  - A) Principal plus accumulated interest
  - B) The original principal only
  - C) Future value
  - D) Depreciation
- answer: B
- reasoning: Simple interest is computed only on the original principal: I = P × r × t. Compound interest is computed on principal plus accumulated interest, so it grows faster.
- tip: Simple interest: I = P·r·t (principal only). Compound interest: A = P(1+r)ⁿ (interest on interest, grows faster). Compound > simple over time.

### Q462
- chapter: 10
- topic: Interest
- question: The future value of a present amount P at interest rate r for n years (compound) is:
- options:
  - A) P × r × n
  - B) P (1 + r)ⁿ
  - C) P + r + n
  - D) P / (1 + r)ⁿ
- answer: B
- reasoning: With compound interest the future value is F = P(1 + r)ⁿ. The reverse (present value of a future amount) is P = F/(1 + r)ⁿ, used in NPV discounting.
- tip: Future value: F = P(1+r)ⁿ. Present value: P = F/(1+r)ⁿ (discounting). NPV uses present value of all future cash flows. Core engineering-economics formulas.

### Q463
- chapter: 10
- topic: Professional ethics
- question: In engineering ethics, the engineer's paramount responsibility is to:
- options:
  - A) Please the client at all costs
  - B) Maximize profit
  - C) Finish quickly
  - D) Hold paramount the safety, health, and welfare of the public
- answer: D
- reasoning: The first canon of virtually all engineering codes of ethics is that engineers shall hold paramount the safety, health and welfare of the public — above client or employer interests.
- tip: Engineering ethics #1 canon: public safety, health, welfare PARAMOUNT (above profit/client). If a project endangers the public, the engineer must act. A recurring exam point.

### Q464
- chapter: 10
- topic: Nepal Engineering Council
- question: The Nepal Engineering Council was established under the Nepal Engineering Council Act of:
- options:
  - A) 2050 BS
  - B) 2060 BS
  - C) 2055 BS
  - D) 2065 BS
- answer: C
- reasoning: The Nepal Engineering Council (NEC) was established under the Nepal Engineering Council Act, 2055 BS (1999 AD), to regulate engineering practice, register engineers and accredit engineering education.
- tip: Nepal Engineering Council Act = 2055 BS (1999 AD). NEC regulates engineering practice, registers engineers (the license you're sitting for), accredits programs. Key Nepal-specific fact.

### Q465
- chapter: 10
- topic: Nepal Engineering Council
- question: A primary function of the Nepal Engineering Council is to:
- options:
  - A) Register engineers and regulate the engineering profession
  - B) Build roads directly
  - C) Set fuel prices
  - D) Sell construction materials
- answer: A
- reasoning: The NEC registers qualified engineers (granting the license to practice), maintains professional standards and a code of conduct, and accredits engineering education programs in Nepal.
- tip: NEC functions: register engineers (licensing), regulate the profession, enforce a code of conduct, accredit engineering education. It does not execute construction itself.

### Q466
- chapter: 10
- topic: Engineering drawing
- question: Nepal follows which projection system in engineering drawing?
- options:
  - A) Third-angle projection
  - B) First-angle projection
  - C) No standard
  - D) Isometric only
- answer: B
- reasoning: Nepal (following ISO/European/Indian practice) uses first-angle projection, where the object is placed between the observer and the plane of projection. The USA uses third-angle.
- tip: First-angle projection: Nepal, Europe, India, ISO (object between viewer and plane). Third-angle: USA, Canada (plane between viewer and object). Views are arranged oppositely.

### Q467
- chapter: 10
- topic: Project management
- question: The Work Breakdown Structure (WBS) is used to:
- options:
  - A) Calculate interest
  - B) Set salaries
  - C) Decompose a project into smaller manageable tasks
  - D) Hire workers
- answer: C
- reasoning: A Work Breakdown Structure decomposes a project hierarchically into smaller, manageable deliverables and tasks, forming the basis for scheduling, costing and assigning responsibility.
- tip: WBS: hierarchical decomposition of a project into tasks/deliverables. Foundation for scheduling, cost estimation, resource assignment. "Divide and conquer" the project.

### Q468
- chapter: 10
- topic: Project phases
- question: Which is the correct general order of project management phases?
- options:
  - A) Planning → Closure → Execution
  - B) Initiation → Planning → Execution → Monitoring → Closure
  - C) Closure → Initiation → Planning
  - D) Execution → Initiation → Planning → Closure
- answer: B
- reasoning: The standard project life cycle is Initiation → Planning → Execution → Monitoring & Controlling → Closure (PMI phases). Each builds on the previous.
- tip: PM phases (PMI): Initiation → Planning → Execution → Monitoring & Controlling → Closure. Monitoring runs alongside execution. Closure formalizes completion.

### Q469
- chapter: 10
- topic: Cost concepts
- question: A cost that does not change with the level of output is a:
- options:
  - A) Fixed cost
  - B) Opportunity cost
  - C) Variable cost
  - D) Marginal cost
- answer: A
- reasoning: A fixed cost (rent, salaries, equipment) stays the same regardless of production volume. Variable costs (materials, labor per unit) change with output. Total cost = fixed + variable.
- tip: Fixed cost: constant regardless of output (rent, salaries). Variable cost: changes with output (materials). Total = fixed + variable. Break-even balances them with revenue.

### Q470
- chapter: 10
- topic: Break-even analysis
- question: The break-even point is where:
- options:
  - A) Costs are zero
  - B) Profit is maximum
  - C) Total revenue equals total cost
  - D) Revenue is zero
- answer: C
- reasoning: The break-even point is the output level where total revenue equals total cost, so profit is zero. Below it the project makes a loss; above it, a profit.
- tip: Break-even: total revenue = total cost (zero profit). Break-even quantity = fixed cost / (price − variable cost per unit). Beyond it → profit.

### Q471
- chapter: 10
- topic: Payback period
- question: The payback period of a project is the time required to:
- options:
  - A) Recover the initial investment from cash inflows
  - B) Double the investment
  - C) Pay all taxes
  - D) Complete construction
- answer: A
- reasoning: The payback period is the time needed for cumulative cash inflows to recover the initial investment. It is simple but ignores the time value of money and cash flows after payback.
- tip: Payback period: time to recover initial investment. Shorter = better/less risky. Weakness: ignores time value of money and post-payback returns. Discounted payback fixes the first.

### Q472
- chapter: 10
- topic: Risk management
- question: The first step in risk management is risk:
- options:
  - A) Mitigation
  - B) Identification
  - C) Acceptance
  - D) Transfer
- answer: B
- reasoning: Risk management begins with risk identification (finding potential risks), followed by analysis/assessment (likelihood and impact), then response planning (avoid, mitigate, transfer, accept) and monitoring.
- tip: Risk management steps: Identify → Analyze (likelihood × impact) → Plan response (avoid/mitigate/transfer/accept) → Monitor. Identification comes first.

### Q473
- chapter: 10
- topic: Contracts
- question: In a lump-sum (fixed-price) contract, the contractor:
- options:
  - A) Has no fixed obligations
  - B) Is paid hourly only
  - C) Is paid based on actual costs plus a fee
  - D) Agrees to complete the work for a fixed total price
- answer: D
- reasoning: In a lump-sum/fixed-price contract the contractor completes the defined scope for one fixed price, bearing the risk of cost overruns. In cost-plus contracts the owner reimburses actual costs plus a fee.
- tip: Lump-sum (fixed-price): one fixed price, contractor bears overrun risk (clear scope). Cost-plus: actual cost + fee, owner bears risk (uncertain scope). Unit-price: per-quantity rates.

### Q474
- chapter: 10
- topic: Professional ethics
- question: An engineer offered a bribe to approve substandard work should:
- options:
  - A) Negotiate a higher amount
  - B) Ignore the standards
  - C) Refuse and report it, upholding professional integrity
  - D) Accept it quietly
- answer: C
- reasoning: Engineering codes of conduct require honesty and integrity; accepting a bribe to approve substandard work endangers the public and violates ethics. The engineer must refuse and report it.
- tip: Ethics: refuse bribes, uphold integrity, never compromise public safety for money. Conflicts of interest must be disclosed. Integrity is core to the NEC code of conduct.

### Q475
- chapter: 10
- topic: Quality management
- question: Total Quality Management (TQM) emphasizes:
- options:
  - A) Reducing quality to cut cost
  - B) Ignoring customer feedback
  - C) Inspecting only the final product
  - D) Continuous improvement involving everyone in the organization
- answer: D
- reasoning: TQM is a management approach focused on continuous improvement, customer satisfaction and the involvement of all employees in quality, rather than relying only on final inspection.
- tip: TQM: continuous improvement (Kaizen), customer focus, everyone involved, data-driven. PDCA cycle (Plan-Do-Check-Act). Quality built in, not just inspected at the end.

### Q476
- chapter: 10
- topic: Resource management
- question: Resource leveling in project scheduling aims to:
- options:
  - A) Remove all resources
  - B) Increase resource peaks
  - C) Smooth resource usage to avoid over-allocation
  - D) Shorten every task
- answer: C
- reasoning: Resource leveling adjusts the schedule (often using activity float) to smooth out resource demand and avoid over-allocation or sharp peaks, sometimes extending the project duration.
- tip: Resource leveling: smooth resource use, avoid over-allocation (may extend duration). Uses float of non-critical tasks. Resource smoothing keeps the end date but levels within float.

### Q477
- chapter: 10
- topic: Earned value
- question: In Earned Value Management, a Cost Performance Index (CPI) less than 1 indicates the project is:
- options:
  - A) Under budget
  - B) On budget exactly
  - C) Over budget
  - D) Ahead of schedule
- answer: C
- reasoning: CPI = Earned Value / Actual Cost. A CPI < 1 means you are getting less value than you spent — the project is over budget. CPI > 1 means under budget.
- tip: EVM: CPI = EV/AC (<1 over budget, >1 under). SPI = EV/PV (<1 behind schedule, >1 ahead). Index < 1 is bad, > 1 is good. CPI = cost, SPI = schedule.

### Q478
- chapter: 10
- topic: Feasibility study
- question: A feasibility study is conducted to determine whether a project is:
- options:
  - A) Already complete
  - B) Popular on social media
  - C) Technically, economically, and operationally viable
  - D) The cheapest possible
- answer: C
- reasoning: A feasibility study assesses whether a proposed project is viable across dimensions — technical, economic, legal, operational and schedule (TELOS) — before committing resources to it.
- tip: Feasibility study dimensions (TELOS): Technical, Economic, Legal, Operational, Schedule. Done before project approval to avoid investing in unviable projects.

### Q479
- chapter: 10
- topic: Engineering drawing
- question: In engineering drawing, an isometric view shows:
- options:
  - A) A cross-section only
  - B) Three faces of an object in a single 3D-like pictorial view
  - C) Only the top
  - D) Only the front face
- answer: B
- reasoning: An isometric view is a pictorial drawing showing three faces (front, top, side) in one 3D-like view, with axes at 120° and dimensions kept to scale along the axes.
- tip: Isometric: 3D pictorial, three faces visible, axes at 120°, true measurements along axes. Orthographic: separate 2D views (front/top/side). Isometric shows the whole object at once.

### Q480
- chapter: 10
- topic: Procurement
- question: A "tender" in project procurement is:
- options:
  - A) A construction material
  - B) A safety rule
  - C) A formal invitation to submit bids for work
  - D) A type of payment
- answer: C
- reasoning: A tender is a formal invitation for contractors/suppliers to submit competitive bids for a project; the process aims for transparency and value for money. The awarded bid becomes a contract.
- tip: Tender = formal bid invitation (transparent, competitive). Process: prepare documents → invite → evaluate bids → award contract. Common in public-sector procurement.

### Q481
- chapter: 10
- topic: Project organization
- question: In a matrix organization, team members report to:
- options:
  - A) Only the project manager
  - B) No one
  - C) Both a functional manager and a project manager
  - D) Only customers
- answer: C
- reasoning: In a matrix organization, employees have dual reporting lines — to their functional manager and to the project manager — balancing functional expertise with project focus, though it can cause authority conflicts.
- tip: Matrix org: dual reporting (functional + project manager). Balances expertise and project focus, but risks conflicts over authority/priorities. Strong/weak/balanced matrix variants.

### Q482
- chapter: 10
- topic: Cash flow
- question: A cash flow diagram represents:
- options:
  - A) The critical path
  - B) The organization chart
  - C) The drawing scale
  - D) The timing and magnitude of cash inflows and outflows
- answer: D
- reasoning: A cash flow diagram plots cash inflows (up arrows) and outflows (down arrows) along a time axis, helping visualize and analyze the economics of a project over its life.
- tip: Cash flow diagram: time axis with up arrows (inflows/receipts) and down arrows (outflows/costs). Basis for NPV, IRR, payback calculations.

### Q483
- chapter: 10
- topic: Opportunity cost
- question: Opportunity cost is the:
- options:
  - A) Cost paid in cash
  - B) Cost of raw materials
  - C) Tax amount
  - D) Value of the best alternative foregone
- answer: D
- reasoning: Opportunity cost is the value of the next-best alternative you give up when making a choice. It is central to rational economic decision-making, even though it isn't an explicit cash outlay.
- tip: Opportunity cost = value of the best alternative foregone (implicit, not cash). Choosing project A over a better project B means B's return is A's opportunity cost.

### Q484
- chapter: 10
- topic: PERT/CPM
- question: "Float" or "slack" of an activity is the amount of time it can be delayed without:
- options:
  - A) Delaying the overall project completion
  - B) Spending money
  - C) Starting the project
  - D) Changing its cost
- answer: A
- reasoning: Float (slack) is how long a non-critical activity can be delayed without delaying the project's completion date. Critical activities have zero float.
- tip: Float/slack = allowable delay without affecting the finish date. Total float = LS − ES = LF − EF. Critical path activities: zero float. Use float for resource leveling.

### Q485
- chapter: 10
- topic: Contract management
- question: A penalty clause in a construction contract typically applies when the contractor:
- options:
  - A) Finishes early
  - B) Fails to complete work by the agreed deadline
  - C) Hires more workers
  - D) Uses local materials
- answer: B
- reasoning: A penalty (liquidated damages) clause imposes a financial charge when the contractor fails to meet the agreed completion deadline, compensating the owner for delay. Some contracts also include early-completion bonuses.
- tip: Penalty/liquidated damages clause: charges for late completion (compensates owner for delay). Bonus clause: rewards early completion. Encourages on-time delivery.

### Q486
- chapter: 10
- topic: Decision making
- question: When comparing two projects with different lifespans, the appropriate economic comparison uses:
- options:
  - A) Equivalent annual cost / annual worth
  - B) The longer name
  - C) Only initial cost
  - D) Number of workers
- answer: A
- reasoning: To fairly compare projects with unequal lives, the Equivalent Annual Cost (or annual worth) method converts each project's costs/benefits into an equivalent uniform annual amount, making them directly comparable.
- tip: Unequal project lives → compare using Equivalent Annual Cost (EAC) / Annual Worth, or the least-common-multiple-of-lives method. Don't compare raw NPVs of different-length projects directly.

### Q487
- chapter: 10
- topic: Sustainability
- question: Sustainable development in engineering means meeting present needs:
- options:
  - A) Regardless of the future
  - B) Without compromising future generations' ability to meet theirs
  - C) Using maximum resources now
  - D) Ignoring the environment
- answer: B
- reasoning: Sustainable development (Brundtland definition) meets present needs without compromising the ability of future generations to meet their own — balancing economic, social and environmental concerns.
- tip: Sustainable development: meet present needs without harming future generations (Brundtland). Three pillars: economic, social, environmental. Increasingly central to engineering ethics.

### Q488
- chapter: 10
- topic: Inflation
- question: Inflation in engineering economics refers to:
- options:
  - A) A type of depreciation
  - B) A project delay
  - C) A general rise in prices that reduces purchasing power over time
  - D) An increase in interest rates
- answer: C
- reasoning: Inflation is a general rise in prices over time, reducing money's purchasing power. Economic analyses use real (inflation-adjusted) vs nominal values to account for it.
- tip: Inflation: prices rise, purchasing power falls. Real interest rate ≈ nominal rate − inflation rate. Use consistent real or nominal terms in cash flow analysis.

### Q489
- chapter: 10
- topic: Project closure
- question: A key activity during project closure is:
- options:
  - A) Hiring the team
  - B) Defining requirements
  - C) Writing the initial proposal
  - D) Documenting lessons learned and formally handing over deliverables
- answer: D
- reasoning: Project closure formalizes completion: handing over deliverables, obtaining client acceptance, closing contracts, releasing resources, and documenting lessons learned for future projects.
- tip: Closure activities: deliverable handover, client sign-off, contract closure, release resources, document lessons learned. Lessons learned improve future projects.

### Q490
- chapter: 10
- topic: Stakeholders
- question: A project stakeholder is:
- options:
  - A) Anyone affected by or who can affect the project
  - B) Only the funding bank
  - C) Only the project manager
  - D) Only the contractor
- answer: A
- reasoning: A stakeholder is any individual or group that affects, or is affected by, the project — including the client, users, team, sponsors, regulators and the public. Stakeholder management is key to success.
- tip: Stakeholder = anyone affecting or affected by the project (client, users, team, sponsor, regulators, public). Identify and manage them by influence/interest (stakeholder matrix).

### Q491
- chapter: 10
- topic: Engineering drawing
- question: In orthographic projection, the three principal views typically shown are:
- options:
  - A) Only the front
  - B) Isometric, oblique, perspective
  - C) Front, top, and side
  - D) Front, back, and bottom only
- answer: C
- reasoning: Orthographic projection commonly shows three principal 2D views — front (elevation), top (plan) and side (end) — together fully describing a 3D object's dimensions.
- tip: Orthographic 3 standard views: front (elevation), top (plan), side (end). Each is a 2D view from a perpendicular direction. First-angle arranges them per Nepal/ISO convention.

### Q492
- chapter: 10
- topic: Time-cost trade-off
- question: "Crashing" a project schedule means:
- options:
  - A) Adding resources to critical activities to shorten duration, usually at extra cost
  - B) Reducing quality
  - C) Cancelling the project
  - D) Stopping all work
- answer: A
- reasoning: Crashing shortens the project duration by adding resources (overtime, more workers) to critical-path activities, accepting higher cost. It targets critical activities with the lowest cost-per-time-saved.
- tip: Crashing: shorten duration by adding resources to critical activities (costs more). Crash the cheapest-to-crash critical activities first. Fast-tracking = overlapping activities instead.

### Q493
- chapter: 10
- topic: Annuity
- question: A series of equal payments made at regular intervals is called a(n):
- options:
  - A) Annuity
  - B) Lump sum
  - C) Bond
  - D) Gradient
- answer: A
- reasoning: An annuity is a series of equal cash flows occurring at regular intervals (e.g., equal annual loan payments). Engineering economics uses annuity factors to find present/future worth of such series.
- tip: Annuity = equal payments at equal intervals (loans, leases). Uniform series. Present worth uses the (P/A, i, n) factor; future worth uses (F/A, i, n).

### Q494
- chapter: 10
- topic: Implementation
- question: During the implementation (execution) phase of a project, the primary focus is on:
- options:
  - A) Carrying out the planned work to produce deliverables
  - B) Writing the feasibility study
  - C) Defining requirements
  - D) Closing contracts
- answer: A
- reasoning: The implementation/execution phase carries out the project plan — coordinating people and resources to produce the deliverables — while monitoring and controlling progress against the plan.
- tip: Execution/implementation: do the planned work, produce deliverables, manage the team. Runs with monitoring & controlling (track scope/time/cost/quality). The "doing" phase.

### Q495
- chapter: 10
- topic: Engineering ethics
- question: Confidentiality in engineering practice requires an engineer to:
- options:
  - A) Ignore privacy
  - B) Share all client data publicly
  - C) Sell client secrets
  - D) Protect proprietary client information
- answer: D
- reasoning: Engineering codes require engineers to protect confidential and proprietary information of clients and employers, not disclosing it without authorization (except where public safety demands it).
- tip: Confidentiality: protect client/employer proprietary info (don't disclose without consent). Exception: when public safety overrides. Part of professional integrity in the NEC code.

### Q496
- chapter: 10
- topic: Cost estimation
- question: A rough early-stage cost estimate made with limited information is called a:
- options:
  - A) Final bid
  - B) Order-of-magnitude (preliminary) estimate
  - C) Definitive estimate
  - D) Audit
- answer: B
- reasoning: An order-of-magnitude (preliminary/conceptual) estimate is a rough early approximation with a wide accuracy range, made before detailed design. Estimates become more precise (definitive) as the project is defined.
- tip: Estimate types (rough→precise): order-of-magnitude (early, ±50%) → budget → definitive (detailed, ±10%). Accuracy improves as design matures.

### Q497
- chapter: 10
- topic: Quality vs grade
- question: In project quality management, "quality" refers to:
- options:
  - A) The degree to which the project fulfills requirements
  - B) The number of features (grade)
  - C) The lowest cost
  - D) The highest possible specification always
- answer: A
- reasoning: Quality is conformance to requirements and fitness for purpose — meeting the specified needs. Grade is the category of features/specifications. A low-grade product can still be high-quality if it meets its requirements.
- tip: Quality = meets requirements (conformance, fitness for use). Grade = level of features. Low grade + high quality is fine; low quality is always a problem.

### Q498
- chapter: 10
- topic: Engineering registration
- question: To legally practice as a professional engineer in Nepal, one must be:
- options:
  - A) Over 50 years old
  - B) Registered with the Nepal Engineering Council
  - C) A foreign citizen
  - D) A contractor only
- answer: B
- reasoning: To practice professional engineering in Nepal, an engineer must be registered/licensed with the Nepal Engineering Council, which sets the qualification and examination requirements (the basis of this license exam).
- tip: Legal engineering practice in Nepal requires NEC registration (license). The registration exam verifies competence. Practicing without a license is not permitted. Directly relevant to your exam.

### Q499
- chapter: 10
- topic: Monitoring and control
- question: The main purpose of project monitoring and control is to:
- options:
  - A) Compare actual progress against the plan and take corrective action
  - B) Avoid all documentation
  - C) Replace the project plan
  - D) Stop the project
- answer: A
- reasoning: Monitoring and control tracks actual progress (scope, schedule, cost, quality) against the plan, identifies variances, and applies corrective actions to keep the project on track.
- tip: Monitoring & control: measure actual vs planned (scope/time/cost/quality), find variances, correct. Tools: Earned Value (CPI/SPI), status reports, change control. Keeps the project on track.

### Q500
- chapter: 10
- topic: Engineering ethics
- question: If an engineer discovers a design flaw that endangers public safety after construction has begun, they should:
- options:
  - A) Only tell friends
  - B) Stay silent to avoid embarrassment
  - C) Report it promptly and act to protect public safety
  - D) Wait until the project is finished
- answer: C
- reasoning: Because public safety is paramount, an engineer who discovers a safety-endangering flaw must report it promptly and act to protect the public, even if it causes delay, cost or embarrassment. Silence would violate professional ethics.
- tip: Public safety paramount: report safety flaws immediately, even at personal/project cost. Silence is an ethical violation. The recurring theme of engineering ethics — and a likely exam question.

# HIGH-YIELD SUPPLEMENT (from past papers) — added to relevant chapters

### Q501
- chapter: 1
- topic: Amplifier classes
- question: Class A power amplifiers use how many transistors, and Class B push-pull amplifiers use how many?
- options:
  - A) 2 and 4
  - B) 2 and 1
  - C) 1 and 2
  - D) 1 and 1
- answer: C
- reasoning: A Class A amplifier uses a single transistor conducting for the full cycle, while a Class B push-pull amplifier uses two transistors, each conducting for half the cycle. This past-paper favourite tests the basic count.
- tip: Class A: 1 transistor, full cycle, low efficiency (~25-50%). Class B push-pull: 2 transistors, half cycle each, ~78.5% efficiency.

### Q502
- chapter: 1
- topic: Amplifier classes
- question: A Class B amplifier operates in which region(s)?
- options:
  - A) Active and cut-off regions
  - B) Cut-off only
  - C) Saturation and active
  - D) Saturation only
- answer: A
- reasoning: Each transistor in a Class B amplifier conducts for only half the input cycle, so it swings between the active region (when conducting) and cut-off (when off). This causes crossover distortion at the handover.
- tip: Class B: each transistor conducts ~180°, biased at cut-off. Suffers crossover distortion. Class AB biases slightly into conduction to fix this.

### Q503
- chapter: 1
- topic: CMOS
- question: CMOS technology is primarily known for:
- options:
  - A) Low power consumption
  - B) High power consumption
  - C) High voltage operation
  - D) High-speed analog amplification
- answer: A
- reasoning: CMOS draws significant current only during switching (almost no static power), giving very low power consumption — the reason it dominates modern digital ICs and battery-powered devices.
- tip: CMOS = low power (current mainly during switching). Uses complementary NMOS + PMOS. Dominant logic family for microprocessors and memory.

### Q504
- chapter: 1
- topic: Op-amp applications
- question: When a square wave is applied to an op-amp integrator, the output is a:
- options:
  - A) Constant DC
  - B) Square wave
  - C) Sine wave
  - D) Triangular wave
- answer: D
- reasoning: An integrator outputs the time-integral of its input. The integral of a constant (each half of a square wave) is a ramp, so alternating levels produce a triangular wave. A differentiator does the reverse.
- tip: Integrator: square → triangular, and the integral of a sine is a (−cosine) sine. Differentiator: square → spikes, triangular → square. Integrator = ramp generator.

### Q505
- chapter: 1
- topic: Network theorems
- question: The superposition theorem CANNOT be used to directly calculate:
- options:
  - A) Power
  - B) Voltage
  - C) Current
  - D) Branch currents from each source
- answer: A
- reasoning: Superposition applies only to linear quantities (voltage, current). Power depends on the square of current/voltage (P=I²R), which is non-linear, so you must first find the total current/voltage, then compute power.
- tip: Superposition works for V and I (linear), NOT power (P∝I², non-linear). Find total I or V first, then compute power separately.

### Q506
- chapter: 1
- topic: Series-parallel power
- question: Three equal resistors in series across an EMF source dissipate 10 W. If the same three resistors are reconnected in parallel across the same source, the total power dissipated is:
- options:
  - A) 90 W
  - B) 270 W
  - C) 10 W
  - D) 30 W
- answer: A
- reasoning: Series resistance is 3R, parallel is R/3 — a factor of 9 lower. Since P = V²/R for a fixed source voltage, lower resistance means higher power: 9 × 10 W = 90 W.
- tip: For a fixed voltage source, P = V²/R. Series (3R) → parallel (R/3) is 9× less resistance → 9× more power. 10 W → 90 W.

### Q507
- chapter: 1
- topic: Resistance and dimensions
- question: Two wires of the same length and material have cross-sectional areas in ratio 1:4. If the thinner wire has resistance 40 Ω, the thicker wire's resistance is:
- options:
  - A) 80 Ω
  - B) 40 Ω
  - C) 10 Ω
  - D) 160 Ω
- answer: C
- reasoning: Resistance R = ρL/A, so R is inversely proportional to area. Four times the area gives one-quarter the resistance: 40/4 = 10 Ω.
- tip: R = ρL/A. R ∝ 1/area, R ∝ length. 4× area → ¼ resistance (40→10Ω). Double the length → double R.

### Q508
- chapter: 1
- topic: Standing wave ratio
- question: If the reflection coefficient is 0.8, the Standing Wave Ratio (SWR) is:
- options:
  - A) 9
  - B) 4.5
  - C) 5
  - D) 18
- answer: A
- reasoning: SWR = (1 + |Γ|)/(1 − |Γ|) = (1 + 0.8)/(1 − 0.8) = 1.8/0.2 = 9. SWR ranges from 1 (perfect match) to infinity (total reflection).
- tip: SWR = (1+Γ)/(1−Γ). Γ=0.8 → SWR=9. For Z₀=50, Z_L=75: Γ=(75−50)/(75+50)=0.2 → SWR=1.5. SWR=1 is a perfect match.

### Q509
- chapter: 1
- topic: BJT operation
- question: A BJT with the base-emitter junction forward biased and the base-collector junction reverse biased operates in the:
- options:
  - A) Active region
  - B) Cut-off region
  - C) Saturation region
  - D) Reverse-active region
- answer: A
- reasoning: This bias combination (BE forward, BC reverse) is the active region, where the transistor amplifies. It is the standard operating mode for linear amplifiers.
- tip: Active: BE forward, BC reverse (amplifier). Saturation: both forward (ON switch). Cut-off: both reverse (OFF switch). Reverse-active: BE reverse, BC forward (rarely used).

### Q510
- chapter: 1
- topic: RC time constant
- question: In a series RC circuit with R = 4 Ω and C = 2 µF, the time constant is:
- options:
  - A) 4 µs
  - B) 16 µs
  - C) 8 µs
  - D) 2 µs
- answer: C
- reasoning: The time constant τ = RC = 4 Ω × 2 µF = 8 µs. After one time constant a charging capacitor reaches about 63% of its final voltage.
- tip: τ = RC (here 4×2 = 8 µs). Watch units: Ω × µF gives µs. After 5τ the capacitor is essentially fully charged.

### Q511
- chapter: 2
- topic: 8085 interrupts
- question: Which interrupt in the 8085 microprocessor is non-maskable?
- options:
  - A) TRAP
  - B) RST 5.5
  - C) RST 6.5
  - D) INTR
- answer: A
- reasoning: TRAP is the only non-maskable hardware interrupt in the 8085 — it cannot be disabled and has the highest priority, reserved for critical events like power failure. The RST interrupts and INTR are maskable.
- tip: 8085 TRAP = non-maskable, highest priority, edge+level triggered, vector 0024H. RST 7.5/6.5/5.5 and INTR are maskable. A very common exam question.

### Q512
- chapter: 2
- topic: 8085 interrupts
- question: The TRAP interrupt in the 8085 is:
- options:
  - A) Non-maskable and software generated
  - B) Non-maskable and both edge- and level-triggered
  - C) Maskable and level triggered
  - D) Maskable and edge triggered only
- answer: B
- reasoning: TRAP is non-maskable and is triggered by both a rising edge and a high level (this dual trigger avoids false triggering by noise). Its fixed vector address is 0024H.
- tip: TRAP: non-maskable, edge AND level triggered (noise immunity), vector 0024H, highest priority. Reserved for emergencies like power failure.

### Q513
- chapter: 2
- topic: BCD correction
- question: When BCD addition produces an invalid result (greater than 9 or a carry), the correction is to add:
- options:
  - A) 1010 (10)
  - B) 1001 (9)
  - C) 0011 (3)
  - D) 0110 (6)
- answer: D
- reasoning: BCD uses only 0000–1001 per digit. If a sum exceeds 9 or generates a carry, adding 6 (0110) skips the six invalid codes (1010–1111) and produces the correct BCD digit plus carry. This is what the DAA instruction does.
- tip: Invalid BCD (>9 or carry) → add 6 (0110). Skips the 6 unused 4-bit codes. The 8085 DAA instruction performs this automatically.

### Q514
- chapter: 2
- topic: Race-around condition
- question: Which flip-flop design specifically eliminates the race-around condition?
- options:
  - A) Basic JK flip-flop
  - B) Master-slave JK flip-flop
  - C) SR flip-flop
  - D) D flip-flop
- answer: B
- reasoning: The master-slave configuration uses two latches clocked on opposite phases, so the output updates only once per clock pulse — eliminating the repeated toggling (race-around) of a level-triggered JK with J=K=1. Edge triggering also solves it.
- tip: Race-around (JK, J=K=1, level clock) → fixed by master-slave or edge triggering. Master-slave = two latches on opposite clock phases.

### Q515
- chapter: 2
- topic: SR flip-flop
- question: A basic SR flip-flop is classified as a:
- options:
  - A) Bistable multivibrator
  - B) Schmitt trigger
  - C) Astable multivibrator
  - D) Monostable multivibrator
- answer: A
- reasoning: An SR flip-flop has two stable states (set and reset) and holds either indefinitely, making it a bistable multivibrator. Monostable has one stable state; astable has none (it oscillates).
- tip: Flip-flop = bistable (2 stable states, memory). Monostable = one-shot (1 stable state). Astable = oscillator (0 stable states). SR forbidden state: S=R=1.

### Q516
- chapter: 2
- topic: SR flip-flop
- question: The forbidden (invalid) input state of an SR flip-flop is:
- options:
  - A) S=0, R=0
  - B) S=0, R=1
  - C) S=1, R=0
  - D) S=1, R=1
- answer: D
- reasoning: With S=R=1, both outputs would try to go high, violating the complementary Q/Q' relationship and producing an unpredictable state when inputs return to 0. So S=R=1 is forbidden.
- tip: SR flip-flop: 00 hold, 01 reset, 10 set, 11 forbidden. The JK flip-flop fixes this by making 11 toggle instead.

### Q517
- chapter: 2
- topic: Universal gates
- question: Which of the following is a universal logic gate?
- options:
  - A) AND
  - B) XOR
  - C) OR
  - D) NAND
- answer: D
- reasoning: NAND (and NOR) are universal gates — any Boolean function can be built using only NAND gates. AND, OR and XOR are not universal on their own.
- tip: Universal gates: NAND and NOR (build any circuit from just one type). NAND→NOT=1, AND=2, OR=3 gates. Used to minimize IC types.

### Q518
- chapter: 2
- topic: Overflow detection
- question: Which logic gate is commonly used to detect overflow or compute parity?
- options:
  - A) NAND
  - B) AND
  - C) OR
  - D) XOR
- answer: D
- reasoning: XOR outputs 1 when inputs differ, which is exactly what parity generation and overflow detection need (overflow = carry-in to MSB differs from carry-out). XOR chains compute parity of a word.
- tip: XOR = parity and overflow detection (1 when inputs differ). Overflow = carry-in ⊕ carry-out of the sign bit. XOR also does bitwise comparison.

### Q519
- chapter: 2
- topic: Display technology
- question: A shadow-mask colour CRT uses how many electron guns?
- options:
  - A) 4
  - B) 1
  - C) 3
  - D) 2
- answer: C
- reasoning: A shadow-mask colour CRT uses three electron guns — one each for red, green and blue phosphors. The shadow mask ensures each beam strikes only its corresponding phosphor dots.
- tip: Shadow-mask CRT: 3 electron guns (R, G, B). The mask aligns beams to the correct phosphor dots. Additive RGB colour mixing on screen.

### Q520
- chapter: 2
- topic: Multiplexers
- question: How many 2:1 multiplexers are required to build one 4:1 multiplexer?
- options:
  - A) 5
  - B) 3
  - C) 4
  - D) 2
- answer: B
- reasoning: A 4:1 MUX needs three 2:1 MUXes — two in the first stage to select among the four inputs (controlled by S0) and one in the second stage to choose between their outputs (controlled by S1).
- tip: 4:1 MUX = three 2:1 MUXes (2 + 1, tree structure). General: a 2ⁿ:1 MUX needs (2ⁿ − 1) 2:1 MUXes. Select lines pick the level.

### Q521
- chapter: 4
- topic: 8086 modes
- question: The Intel 8086 microprocessor operates in which two modes?
- options:
  - A) User and Kernel mode
  - B) Real and Protected mode
  - C) Minimum and Maximum mode
  - D) Single and Multi mode
- answer: C
- reasoning: The 8086 has Minimum mode (single-processor systems) and Maximum mode (multiprocessor systems, e.g., with an 8087 coprocessor). The MN/MX pin selects the mode. (Real/Protected modes belong to the 80286 onward.)
- tip: 8086 modes: Minimum (single CPU) and Maximum (multiprocessor, uses a bus controller). Set by the MN/MX pin. Don't confuse with Real/Protected (80286+).

### Q522
- chapter: 4
- topic: 8086 architecture
- question: The Intel 8086 has a data bus and address bus of:
- options:
  - A) 16-bit data, 20-bit address
  - B) 8-bit data, 16-bit address
  - C) 32-bit data, 32-bit address
  - D) 16-bit data, 16-bit address
- answer: A
- reasoning: The 8086 has a 16-bit data bus and a 20-bit address bus, so it can address 2²⁰ = 1 MB of memory. (The 8088 has the same 20-bit address bus but an 8-bit data bus.)
- tip: 8086: 16-bit data, 20-bit address → 1 MB memory. 8085: 8-bit data, 16-bit address → 64 KB. Address bus width sets memory size (2^bits).

### Q523
- chapter: 4
- topic: TRAP characteristics
- question: With respect to the system bus, the 8085 TRAP interrupt is:
- options:
  - A) Software generated
  - B) Non-maskable and asynchronous
  - C) Maskable and vectored
  - D) Maskable and synchronous
- answer: B
- reasoning: TRAP is non-maskable (cannot be disabled) and asynchronous (can occur at any time relative to the clock). It is also vectored (fixed address 0024H). It is the highest-priority 8085 interrupt.
- tip: TRAP: non-maskable, asynchronous, vectored (0024H), highest priority, edge+level triggered. Reserved for power-failure type emergencies.

### Q524
- chapter: 4
- topic: Memory hierarchy
- question: Which is the fastest and most expensive memory in the hierarchy?
- options:
  - A) CPU registers
  - B) Cache
  - C) ROM
  - D) RAM
- answer: A
- reasoning: CPU registers are the fastest (single-cycle access) and most expensive per bit, sitting inside the processor core. Speed and cost decrease down the hierarchy: registers > cache > RAM > disk.
- tip: Fastest/costliest/smallest: registers > L1 > L2 > L3 cache > RAM > SSD > HDD. Closer to the CPU = faster and pricier per bit.

### Q525
- chapter: 4
- topic: RISC architecture
- question: Which set of features best describes RISC architecture?
- options:
  - A) Variable instruction size, no pipelining
  - B) Complex variable-length instructions, few registers, microcode
  - C) Large register set, fixed instruction size, pipelining
  - D) Memory-to-memory operations only
- answer: C
- reasoning: RISC uses a large register file, fixed-length simple instructions (mostly single-cycle), and heavy pipelining. CISC instead has complex variable-length instructions and microcoded control.
- tip: RISC: many registers, fixed-length, single-cycle, pipelined, hardwired (ARM/MIPS). CISC: complex, variable-length, microcoded (x86). Load/store architecture = RISC.

### Q526
- chapter: 4
- topic: Address translation
- question: Logical-to-physical address translation is performed by the:
- options:
  - A) Program counter
  - B) Cache
  - C) Memory Management Unit (MMU)
  - D) ALU
- answer: C
- reasoning: The MMU translates logical (virtual) addresses generated by the CPU into physical addresses in memory, using page tables and the TLB. It also enforces memory protection.
- tip: MMU: virtual → physical address translation (paging, TLB, protection). The TLB caches recent translations to speed this up. Core to virtual memory.

### Q527
- chapter: 4
- topic: Interrupt handling
- question: After an interrupt occurs, the program counter is saved so that it holds:
- options:
  - A) The current instruction
  - B) The address of the next instruction to resume
  - C) The stack pointer
  - D) The interrupt number
- answer: B
- reasoning: Before servicing an interrupt, the CPU pushes the program counter (which already points to the next instruction) onto the stack, so execution can resume correctly after the ISR finishes.
- tip: On interrupt: push PC (address of next instruction) + flags → run ISR → pop to resume. The PC always points to the NEXT instruction.

### Q528
- chapter: 4
- topic: Memory types
- question: Low-cost, low-power embedded systems most commonly use which memory for program storage?
- options:
  - A) Volatile RAM
  - B) Non-volatile memory (ROM/Flash)
  - C) Cache
  - D) Registers
- answer: B
- reasoning: Embedded systems store their program in non-volatile memory (ROM/Flash) so it persists without power and is available immediately at boot. RAM is used for working data only.
- tip: Embedded: program in non-volatile (Flash/ROM), data in RAM. Non-volatile keeps data without power. Microcontrollers integrate Flash + RAM on-chip.

### Q529
- chapter: 5
- topic: FTP
- question: A standard FTP session uses how many TCP connections?
- options:
  - A) 3
  - B) 2
  - C) 4
  - D) 1
- answer: B
- reasoning: FTP uses two separate TCP connections — a control connection (port 21) for commands and a data connection (port 20) for the actual file transfer. This separation is unique among common protocols.
- tip: FTP = 2 TCP connections: control (21) + data (20). Out-of-band control. SFTP (over SSH, port 22) uses a single secure connection.

### Q530
- chapter: 5
- topic: Interleaving
- question: Interleaving in digital communication is used to achieve which type of diversity?
- options:
  - A) Frequency diversity
  - B) Time diversity
  - C) Space diversity
  - D) Polarization diversity
- answer: B
- reasoning: Interleaving rearranges data so that a burst of errors is spread across many codewords over time, converting burst errors into scattered single errors that codes can correct — this is time diversity.
- tip: Interleaving = time diversity (spreads burst errors over time so error-correcting codes can fix them). Common in wireless and CD/storage systems.

### Q531
- chapter: 5
- topic: SSL/TLS layer
- question: SSL (Secure Sockets Layer) operates at which OSI layer?
- options:
  - A) Session layer
  - B) Presentation layer
  - C) Transport layer
  - D) Application layer
- answer: B
- reasoning: SSL/TLS handles encryption and data formatting between the application and transport layers, functions associated with the Presentation layer in the OSI model. (Some texts place it between Application and Transport.)
- tip: SSL/TLS: encryption/security → Presentation layer (OSI). Sits above TCP, below the application. Secures HTTPS (port 443).

### Q532
- chapter: 5
- topic: Firewall layer
- question: A packet-filtering firewall operates primarily at which OSI layer?
- options:
  - A) Data Link layer
  - B) Presentation layer
  - C) Network layer
  - D) Application layer
- answer: C
- reasoning: A packet-filtering firewall inspects IP headers (source/destination addresses and ports) at the Network layer (Layer 3, also using Layer 4 port info) and forwards or drops packets by rules, without tracking connection state.
- tip: Packet-filter firewall: Network layer (L3, header-based, stateless). Stateful firewall: tracks connections. Proxy/application firewall: Layer 7 (inspects content).

### Q533
- chapter: 5
- topic: Wireless access
- question: Wireless LANs (Wi-Fi) use which medium-access method?
- options:
  - A) TDMA
  - B) CSMA/CA
  - C) CSMA/CD
  - D) Token passing
- answer: B
- reasoning: Wi-Fi uses CSMA/CA (Collision Avoidance) because a wireless node cannot reliably detect collisions while transmitting. It avoids collisions using waiting, acknowledgements and optional RTS/CTS handshaking.
- tip: Wi-Fi = CSMA/CA (avoid collisions, can't detect them on radio). Wired Ethernet = CSMA/CD (detect collisions). CA uses RTS/CTS and ACKs.

### Q534
- chapter: 5
- topic: Network process identification
- question: A specific network process (endpoint) is uniquely identified by:
- options:
  - A) IP address alone
  - B) URL alone
  - C) MAC address alone
  - D) IP address + port number (a socket)
- answer: D
- reasoning: A process endpoint is identified by the combination of IP address (which host) and port number (which application) — together called a socket. This allows many services on one host.
- tip: Socket = IP address + port number (identifies a process endpoint). IP = host, port = application. A TCP connection = 4-tuple (src IP+port, dst IP+port).

### Q535
- chapter: 5
- topic: Network layer functions
- question: Which of the following is NOT a function of the Network layer?
- options:
  - A) Internetworking
  - B) Congestion control
  - C) Routing
  - D) Process-to-process error control
- answer: D
- reasoning: The Network layer handles routing, logical addressing, internetworking and congestion control. End-to-end (process-to-process) reliability and error control are Transport-layer functions.
- tip: Network layer: routing, logical (IP) addressing, internetworking, congestion control. Transport layer: process-to-process delivery, segmentation, end-to-end error/flow control.

### Q536
- chapter: 5
- topic: Multicast addressing
- question: Which class of IPv4 addresses is reserved for multicasting?
- options:
  - A) Class B
  - B) Class D
  - C) Class A
  - D) Class C
- answer: B
- reasoning: Class D (224.0.0.0 to 239.255.255.255) is reserved for multicast — one-to-many delivery to a group. Class E (240–255) is reserved/experimental.
- tip: Class D = multicast (224-239). First octet ranges: A 1-126, B 128-191, C 192-223, D 224-239, E 240-255. 127 = loopback.

### Q537
- chapter: 5
- topic: Subnetting
- question: The network address of the IP 192.10.16.32 with a /25 mask is:
- options:
  - A) 192.10.16.32
  - B) 192.10.16.64
  - C) 192.10.16.0
  - D) 192.10.16.128
- answer: C
- reasoning: /25 splits the last octet into two subnets: 0–127 and 128–255. Address .32 falls in the first block (0–127), so the network address is 192.10.16.0.
- tip: /25 = blocks of 128 (0-127, 128-255). /26 = blocks of 64. /27 = 32. Network address = the start of the block the IP falls in.

### Q538
- chapter: 5
- topic: CDMA
- question: CDMA (Code Division Multiple Access) allows multiple users to:
- options:
  - A) Use different frequency bands only
  - B) Share the same channel at the same time using unique codes
  - C) Take turns with a token
  - D) Use different time slots only
- answer: B
- reasoning: CDMA assigns each user a unique spreading code, letting all users transmit over the same frequency at the same time; receivers separate signals by their codes. TDMA divides by time, FDMA by frequency.
- tip: CDMA: unique codes, all users share frequency+time simultaneously. TDMA: time slots. FDMA: frequency bands. CDMA underlies 3G and GPS.

### Q539
- chapter: 6
- topic: Pumping lemma
- question: The pumping lemma for regular languages is used to prove that a language is:
- options:
  - A) Regular
  - B) NOT regular
  - C) Context-free
  - D) Finite
- answer: B
- reasoning: The pumping lemma states a property all regular languages must satisfy; it is applied by contradiction to show a language is NOT regular. It cannot prove a language IS regular.
- tip: Pumping lemma → prove NOT regular (by contradiction). There is a separate CFL pumping lemma to prove NOT context-free. Classic example: aⁿbⁿ is not regular.

### Q540
- chapter: 6
- topic: Closure properties
- question: The intersection of a context-free language with a regular language is:
- options:
  - A) Always regular
  - B) Context-sensitive
  - C) Not closed (undefined)
  - D) Context-free
- answer: D
- reasoning: Context-free languages are closed under intersection with regular languages — the result is always context-free. (However, the intersection of two CFLs need not be context-free.)
- tip: CFL ∩ regular = CFL (closed). But CFL ∩ CFL may NOT be context-free. CFLs are not closed under intersection or complement in general.

### Q541
- chapter: 6
- topic: Line clipping
- question: The Cohen-Sutherland line-clipping algorithm divides the 2D plane into how many regions?
- options:
  - A) 4
  - B) 9
  - C) 6
  - D) 12
- answer: B
- reasoning: Cohen-Sutherland divides the plane into 9 regions around the clipping window (the window itself plus 8 surrounding regions), each assigned a 4-bit outcode used to quickly accept, reject or clip lines.
- tip: Cohen-Sutherland: 9 regions, 4-bit outcodes (top, bottom, right, left). Region 0000 = inside window. Used for line clipping; Sutherland-Hodgman clips polygons.

### Q542
- chapter: 6
- topic: Scaling transformation
- question: In 2D scaling with factors Sx and Sy where Sx ≠ Sy, the transformation is called:
- options:
  - A) Translation
  - B) Rotation
  - C) Uniform scaling
  - D) Non-uniform (differential) scaling
- answer: D
- reasoning: When the scale factors along the axes differ (Sx ≠ Sy), the object is stretched unevenly — non-uniform scaling, which changes the object's proportions. Uniform scaling uses Sx = Sy.
- tip: Sx = Sy → uniform scaling (shape preserved). Sx ≠ Sy → non-uniform (distorts proportions). Factor < 1 shrinks; > 1 enlarges.

### Q543
- chapter: 6
- topic: Polygon filling
- question: Which algorithm is used to fill the interior of a polygon?
- options:
  - A) DDA
  - B) Bresenham line
  - C) Cohen-Sutherland
  - D) Scan-line or flood/boundary fill
- answer: D
- reasoning: Polygon interiors are filled using scan-line fill (processing horizontal scan lines and filling between edge intersections) or seed-based flood/boundary fill. DDA and Bresenham draw lines; Cohen-Sutherland clips them.
- tip: Polygon fill: scan-line (edge intersections per row) or flood/boundary fill (seed-based). Line drawing: DDA, Bresenham. Clipping: Cohen-Sutherland.

### Q544
- chapter: 6
- topic: 8-Queens
- question: How many distinct solutions does the 8-Queens problem have?
- options:
  - A) 92
  - B) 128
  - C) 8
  - D) 46
- answer: A
- reasoning: The 8-Queens problem has 92 distinct solutions (placing 8 non-attacking queens on a chessboard). Accounting for board symmetries, there are 12 fundamental (unique) solutions.
- tip: 8-Queens: 92 total solutions, 12 fundamental (unique up to symmetry). 4-Queens: 2 solutions. Solved by backtracking — a classic AI/CS example.

### Q545
- chapter: 6
- topic: Color model
- question: In an 8-bit-per-channel system, each RGB colour component has a value range of:
- options:
  - A) 0 to 4
  - B) 0 to 255
  - C) 0 to 1023
  - D) 0 to 127
- answer: B
- reasoning: 8 bits per channel gives 2⁸ = 256 levels, so each of R, G, B ranges from 0 to 255. Combined, 24-bit colour yields about 16.7 million colours.
- tip: 8 bits/channel → 0-255 per colour. 24-bit RGB = 16.7M colours ("true colour"). n bits → 2ⁿ levels (0 to 2ⁿ−1).

### Q546
- chapter: 7
- topic: Circular queue
- question: In a circular queue of size N, the queue is full when:
- options:
  - A) rear = N − 1
  - B) (rear + 1) mod N = front
  - C) front = 0
  - D) rear = front
- answer: B
- reasoning: A circular queue is full when advancing rear by one would collide with front: (rear + 1) mod N = front. One slot is typically left empty to distinguish full from empty (where front = rear).
- tip: Circular queue: full when (rear+1) mod N = front; empty when front = rear. One slot sacrificed to tell full from empty. mod N wraps around.

### Q547
- chapter: 7
- topic: AVL tree
- question: The maximum height of an AVL tree with N nodes is on the order of:
- options:
  - A) N
  - B) 1.44 log₂(N) (i.e., O(log N))
  - C) N/2
  - D) N²
- answer: B
- reasoning: An AVL tree is height-balanced, keeping its height at about 1.44·log₂(N) — O(log N). This guarantees O(log N) search, insert and delete, unlike a skewed BST which can reach height N.
- tip: AVL height ≈ 1.44·log₂(N) = O(log N). Strictly balanced (balance factor −1,0,+1). Guarantees O(log N) operations. Red-black trees are more loosely balanced.

### Q548
- chapter: 7
- topic: ACID atomicity
- question: In DBMS transactions, the ACID property guaranteeing all-or-nothing execution is:
- options:
  - A) Durability
  - B) Atomicity
  - C) Isolation
  - D) Consistency
- answer: B
- reasoning: Atomicity ensures a transaction executes completely or not at all — if any part fails, the whole transaction rolls back. Consistency keeps the database valid; isolation handles concurrency; durability persists committed data.
- tip: ACID: Atomicity (all or nothing), Consistency (valid states), Isolation (concurrent = serial effect), Durability (committed survives crash). Managed by the transaction manager.

### Q549
- chapter: 7
- topic: Normalization
- question: Partial dependency is removed in which normal form?
- options:
  - A) 1NF
  - B) 2NF
  - C) 3NF
  - D) BCNF
- answer: B
- reasoning: 2NF removes partial dependency — a non-key attribute depending on only part of a composite primary key. It requires the table to be in 1NF and every non-key attribute to depend on the whole key.
- tip: 1NF: atomic values. 2NF: no partial dependency. 3NF: no transitive dependency. BCNF: every determinant is a candidate key.

### Q550
- chapter: 7
- topic: Warshall's algorithm
- question: Warshall's algorithm is used to compute the:
- options:
  - A) Shortest path
  - B) Minimum spanning tree
  - C) Transitive closure of a graph
  - D) Maximum flow
- answer: C
- reasoning: Warshall's algorithm computes the transitive closure of a directed graph (which vertices are reachable from which) in O(V³). Floyd's variant (Floyd-Warshall) extends it to all-pairs shortest paths.
- tip: Warshall = transitive closure (reachability). Floyd-Warshall = all-pairs shortest paths, O(V³). Prim/Kruskal = MST. Dijkstra = single-source shortest path.

### Q551
- chapter: 7
- topic: STL containers
- question: Which STL container stores elements as key-value pairs?
- options:
  - A) queue
  - B) stack
  - C) map
  - D) vector
- answer: C
- reasoning: std::map stores key-value pairs sorted by key (typically a balanced BST), giving O(log N) lookup. unordered_map uses hashing for average O(1). vector/stack/queue store single values.
- tip: STL: map/unordered_map = key-value. vector = dynamic array. set = unique sorted values. map (tree) is sorted; unordered_map (hash) is faster average.

### Q552
- chapter: 7
- topic: Sorting paradigm
- question: Merge sort and quick sort are both based on which algorithmic paradigm?
- options:
  - A) Divide and conquer
  - B) Dynamic programming
  - C) Backtracking
  - D) Greedy
- answer: A
- reasoning: Both divide the array into smaller parts, solve recursively, and combine — the divide-and-conquer paradigm. Quick sort partitions then recurses; merge sort splits then merges.
- tip: Divide and conquer: merge sort, quick sort, binary search. Greedy: Dijkstra, Kruskal. DP: Floyd-Warshall, knapsack. Backtracking: N-Queens.

### Q553
- chapter: 7
- topic: Array size
- question: The total size in bytes of the array declared as int a[12], where int is 4 bytes, is:
- options:
  - A) 48 bytes
  - B) 12 bytes
  - C) 96 bytes
  - D) 24 bytes
- answer: A
- reasoning: Array size = number of elements × size of each element = 12 × 4 = 48 bytes. (If int were 2 bytes, it would be 24 bytes.)
- tip: Array bytes = count × sizeof(element). int a[12] with 4-byte int = 48 bytes. sizeof(array)/sizeof(array[0]) gives the element count.

### Q554
- chapter: 7
- topic: Process control block
- question: Which data structure stores all information about a process in an operating system?
- options:
  - A) Segment table
  - B) Page table
  - C) Process Control Block (PCB)
  - D) File Control Block (FCB)
- answer: C
- reasoning: The Process Control Block (PCB) holds all information about a process — its ID, state, program counter, registers, memory limits and scheduling data. The OS uses it to manage and switch between processes.
- tip: PCB stores process state, PID, PC, registers, priority, memory info. The OS saves/restores the PCB on context switch. FCB is for files.

### Q555
- chapter: 7
- topic: Deadlock conditions
- question: Which of the following is NOT one of the four necessary conditions for deadlock?
- options:
  - A) Hold and wait
  - B) Preemption
  - C) Circular wait
  - D) Mutual exclusion
- answer: B
- reasoning: The four Coffman conditions are mutual exclusion, hold and wait, NO preemption, and circular wait. Preemption (forcibly taking resources) actually prevents deadlock, so it is not a condition.
- tip: Coffman conditions: mutual exclusion, hold and wait, NO preemption, circular wait. Break any one to prevent deadlock. Preemption is a remedy, not a cause.

### Q556
- chapter: 8
- topic: ISO standards
- question: Which ISO standard specifies certifiable requirements for a quality management system?
- options:
  - A) ISO 9004
  - B) ISO 14000
  - C) ISO 9001
  - D) ISO 9000
- answer: C
- reasoning: ISO 9001 specifies the requirements an organization must meet to be certified for its quality management system. ISO 9000 gives fundamentals and vocabulary; ISO 9004 gives improvement guidance; ISO 14000 covers environmental management.
- tip: ISO 9001 = certifiable QMS requirements. ISO 9000 = vocabulary/fundamentals. ISO 14000 = environmental management. Only 9001 is the certifiable one.

### Q557
- chapter: 8
- topic: UML diagrams
- question: Which UML diagram describes the static vocabulary (structure) of a system?
- options:
  - A) Activity diagram
  - B) Class diagram
  - C) State diagram
  - D) Sequence diagram
- answer: B
- reasoning: A class diagram shows the system's classes, their attributes and methods, and relationships — describing its static structure or "vocabulary". Sequence and activity diagrams describe dynamic behaviour.
- tip: Class diagram = static structure/vocabulary. Sequence = time-ordered interactions. Use case = functional requirements. Activity = workflow. Class is the structural backbone.

### Q558
- chapter: 8
- topic: Software testing
- question: Testing individual software components or modules in isolation is called:
- options:
  - A) Integration testing
  - B) Acceptance testing
  - C) Unit testing
  - D) System testing
- answer: C
- reasoning: Unit testing verifies the smallest testable parts (functions/methods/classes) in isolation, usually by developers. Integration tests combined modules; system tests the whole; acceptance is by the customer.
- tip: Levels: Unit (component, developer) → Integration (interfaces) → System (whole, QA) → Acceptance (customer). Unit testing is first and most granular.

### Q559
- chapter: 8
- topic: Agile methodology
- question: Which software development methodology is iterative, incremental, and emphasizes flexibility and collaboration?
- options:
  - A) Waterfall
  - B) V-model
  - C) Big Bang
  - D) Agile
- answer: D
- reasoning: Agile delivers software in short iterative increments, embracing changing requirements and close customer collaboration over rigid planning and documentation. Waterfall and V-model are sequential.
- tip: Agile: iterative, incremental, flexible, collaborative (Scrum, Kanban). Waterfall/V-model: sequential, plan-heavy. Agile suits evolving requirements.

### Q560
- chapter: 8
- topic: Software definition
- question: In software engineering, "software" is best defined as:
- options:
  - A) A set of programs, documentation, and data
  - B) Only documentation and data
  - C) Only a set of executable programs
  - D) Only the source code
- answer: A
- reasoning: Software is more than code — it comprises the programs (instructions), associated documentation (manuals, design docs) and the data/configuration needed to operate. This is the standard engineering definition.
- tip: Software = programs + documentation + data (not just code). Documentation and operating data are integral parts of a software product.

### Q561
- chapter: 8
- topic: Use case
- question: A use case represents an interaction between:
- options:
  - A) Two actors
  - B) An actor and the system (product)
  - C) Two products
  - D) The product and its environment only
- answer: B
- reasoning: A use case captures a sequence of interactions between an actor (user or external system) and the system to achieve a goal. It expresses functional requirements from the actor's viewpoint.
- tip: Use case = actor ↔ system interaction achieving a goal. «include» = mandatory sub-behaviour; «extend» = optional. Captures functional requirements.

### Q562
- chapter: 8
- topic: Project management
- question: In the Critical Path Method (CPM), "crashing" means:
- options:
  - A) Reducing project duration by adding resources, at extra cost
  - B) Delaying the project timeline
  - C) Stopping the project
  - D) Cutting the project scope
- answer: A
- reasoning: Crashing shortens the project by adding resources (overtime, extra workers) to critical-path activities, accepting higher cost. You crash the activities with the lowest cost-per-day-saved first.
- tip: Crashing: shorten duration by adding resources to critical activities (more cost). Fast-tracking: overlap activities instead. Crash the cheapest critical activities first.

### Q563
- chapter: 8
- topic: CPM dummy activity
- question: In a CPM/PERT network, a dummy activity (dashed arrow) is used to:
- options:
  - A) Represent the critical path
  - B) Add slack to the project
  - C) Consume time and resources
  - D) Show a logical dependency without consuming time or resources
- answer: D
- reasoning: A dummy activity shows a logical dependency between activities (maintaining correct precedence) but consumes no time or resources. It is drawn as a dashed arrow with zero duration.
- tip: Dummy activity: dashed arrow, zero time/resources, shows dependency only. Used to keep network logic and unique activity identification correct.

### Q564
- chapter: 8
- topic: Earned value
- question: The Schedule Performance Index (SPI) is calculated as:
- options:
  - A) EV / AC
  - B) EV / PV
  - C) PV / EV
  - D) AC / EV
- answer: B
- reasoning: SPI = Earned Value / Planned Value. SPI < 1 means the project is behind schedule; SPI > 1 means ahead. (CPI = EV/AC measures cost performance.)
- tip: SPI = EV/PV (schedule). CPI = EV/AC (cost). Index < 1 = behind/over; > 1 = ahead/under. EV is the common numerator.

### Q565
- chapter: 9
- topic: Greedy best-first search
- question: Greedy best-first search selects the next node based on:
- options:
  - A) h(n) only (estimated cost to goal)
  - B) g(n) only (cost so far)
  - C) The depth of the node
  - D) f(n) = g(n) + h(n)
- answer: A
- reasoning: Greedy best-first search uses only the heuristic h(n), expanding the node estimated closest to the goal. It is fast but not optimal. A* uses f(n) = g(n) + h(n) and is optimal with an admissible heuristic.
- tip: Greedy best-first: h(n) only (fast, not optimal). A*: g(n)+h(n) (optimal if h admissible). Uniform-cost: g(n) only.

### Q566
- chapter: 9
- topic: A* admissibility
- question: A* search is guaranteed to find an optimal path when the heuristic:
- options:
  - A) Is random
  - B) Overestimates the cost to the goal
  - C) Equals zero always
  - D) Never overestimates the cost to the goal (admissible)
- answer: D
- reasoning: A* is optimal when its heuristic is admissible — it never overestimates the true cost to the goal. If the heuristic overestimates, A* may miss the optimal path.
- tip: A* optimal ⇔ heuristic admissible (never overestimates). Underestimating is safe (h=0 makes A* = uniform-cost). Overestimating breaks optimality.

### Q567
- chapter: 9
- topic: Expert systems
- question: The MYCIN expert system was developed for medical diagnosis and uses approximately 500 rules with which inference method?
- options:
  - A) 500 rules, backward chaining
  - B) 500 rules, forward chaining
  - C) 5000 rules, forward chaining
  - D) 5000 rules, backward chaining
- answer: A
- reasoning: MYCIN, developed at Stanford for diagnosing bacterial/blood infections, used about 500 production rules and backward chaining (goal-driven reasoning from a hypothesized diagnosis back to symptoms).
- tip: MYCIN: Stanford, ~500 rules, backward chaining, bacterial/blood infection diagnosis. PUFF = lung/pulmonary diagnosis. DENDRAL = chemistry.

### Q568
- chapter: 9
- topic: Expert systems
- question: The PUFF expert system is used for:
- options:
  - A) Medical diagnosis of bacterial infections
  - B) Lung (pulmonary) disease diagnosis
  - C) Power system control
  - D) Weather forecasting
- answer: B
- reasoning: PUFF is an expert system for interpreting pulmonary (lung) function test results to diagnose respiratory disorders. MYCIN handles bacterial infections; both are classic Stanford expert systems.
- tip: PUFF = pulmonary/lung diagnosis. MYCIN = bacterial infections. DENDRAL = molecular structure. Classic rule-based expert systems.

### Q569
- chapter: 9
- topic: Defuzzification
- question: A defuzzifier in a fuzzy logic system:
- options:
  - A) Generates fuzzy rules
  - B) Converts crisp input into fuzzy values
  - C) Stores membership functions
  - D) Converts fuzzy output into a crisp value
- answer: D
- reasoning: A defuzzifier converts the fuzzy result of the inference engine back into a single crisp output value (e.g., by the centroid method). The fuzzifier does the opposite, mapping crisp inputs to fuzzy membership values.
- tip: Fuzzifier: crisp → fuzzy (membership). Defuzzifier: fuzzy → crisp output (e.g., centroid). Pipeline: fuzzify → inference (rules) → defuzzify.

### Q570
- chapter: 9
- topic: AI history
- question: Who is regarded as the "Father of Artificial Intelligence"?
- options:
  - A) John McCarthy
  - B) Alan Turing
  - C) Herbert Simon
  - D) Marvin Minsky
- answer: A
- reasoning: John McCarthy coined the term "Artificial Intelligence" in 1956 (Dartmouth Conference) and is regarded as the field's father. Turing laid theoretical foundations (the Turing test) but predates the term.
- tip: John McCarthy = "Father of AI", coined the term (1956 Dartmouth), created LISP. Alan Turing = Turing test/machine (theoretical foundation).

### Q571
- chapter: 9
- topic: PEAS framework
- question: In AI, the PEAS framework for describing an agent's task environment stands for:
- options:
  - A) Perception, Energy, Action, State
  - B) Policy, Estimation, Action, Search
  - C) Performance, Environment, Actuators, Sensors
  - D) Planning, Execution, Analysis, Storage
- answer: C
- reasoning: PEAS specifies an agent by its Performance measure, Environment, Actuators (how it acts) and Sensors (how it perceives) — the standard way to define an AI agent's task setting.
- tip: PEAS = Performance measure, Environment, Actuators, Sensors. Used to specify a rational agent's task. e.g. self-driving car: safety/speed, roads, steering/brakes, cameras/lidar.

### Q572
- chapter: 9
- topic: Stochastic gradient descent
- question: Which algorithm updates a neural network's weights using one training sample at a time?
- options:
  - A) Backpropagation
  - B) Newton's method
  - C) Batch gradient descent
  - D) Stochastic gradient descent (SGD)
- answer: D
- reasoning: Stochastic gradient descent updates weights after each individual training example, giving faster but noisier updates. Batch gradient descent uses the whole dataset per update; mini-batch uses small groups.
- tip: SGD: one sample per update (fast, noisy). Batch GD: whole dataset per update (slow, stable). Mini-batch: a compromise (most common in practice).

### Q573
- chapter: 9
- topic: Knowledge representation
- question: A semantic network represents knowledge using which structure?
- options:
  - A) Table
  - B) Tree
  - C) Matrix
  - D) Graph (nodes and labelled links)
- answer: D
- reasoning: A semantic network is a graph where nodes are concepts/objects and labelled edges are relationships (e.g., "is-a", "has-a"), supporting inheritance and associative reasoning.
- tip: Semantic network = graph of concepts + labelled relationships. Other KR methods: frames, production rules, predicate logic, ontologies.

### Q574
- chapter: 9
- topic: Unsupervised learning
- question: Which of the following is an unsupervised learning algorithm?
- options:
  - A) Decision tree
  - B) K-means clustering
  - C) Naive Bayes
  - D) Linear regression
- answer: B
- reasoning: K-means clustering groups unlabelled data into clusters — unsupervised learning. Linear regression, Naive Bayes and decision trees are supervised (they learn from labelled data).
- tip: Unsupervised: K-means, hierarchical clustering, PCA (no labels). Supervised: regression, Naive Bayes, decision trees, SVM (labelled). Reinforcement: reward-based.

### Q575
- chapter: 10
- topic: Nepal Engineering Council
- question: The Nepal Engineering Council (NEC) is best classified as:
- options:
  - A) A government ministry
  - B) An NGO
  - C) A private company
  - D) An autonomous statutory body
- answer: D
- reasoning: The NEC is an autonomous statutory body established under the Nepal Engineering Council Act, 2055 (1999) to regulate the engineering profession — registering engineers and accrediting engineering education. It is not a ministry, NGO or private firm.
- tip: NEC = autonomous statutory body under the NEC Act 2055 (1999). Functions: register/license engineers, set conduct standards, accredit engineering programs.

### Q576
- chapter: 10
- topic: NEC registration
- question: The minimum academic qualification required to register with the Nepal Engineering Council is:
- options:
  - A) Engineering diploma
  - B) Bachelor's degree in engineering
  - C) Master's degree
  - D) PhD
- answer: B
- reasoning: A Bachelor's degree in engineering (from an NEC-recognized program) is the minimum qualification to register as a professional engineer with the NEC. Diploma holders register as sub-engineers, not engineers.
- tip: NEC engineer registration: minimum Bachelor in Engineering from a recognized program. Diploma → sub-engineer category. Foreign degrees must be NEC-recognized.

### Q577
- chapter: 10
- topic: Nepal Engineers' Association
- question: The Nepal Engineers' Association (NEA) is registered under which legislation?
- options:
  - A) Company Act
  - B) Electricity Act
  - C) Nepal Engineering Council Act, 2055
  - D) Society (Association) Registration Act, 2034 (Sanstha Darta Ain)
- answer: D
- reasoning: The Nepal Engineers' Association is a professional society registered under the Society Registration Act, 2034 (Sanstha Darta Ain). It is distinct from the NEC, which is a regulatory statutory body. (Note: NEA also commonly refers to Nepal Electricity Authority — context matters.)
- tip: NEA (Engineers' Association) = registered under Society Registration Act 2034. NEC = regulator under NEC Act 2055. Don't confuse with Nepal Electricity Authority (also "NEA").

### Q578
- chapter: 10
- topic: Labour law
- question: The latest Labour Act of Nepal currently in force was enacted in:
- options:
  - A) 2074 BS
  - B) 2063 BS
  - C) 2056 BS
  - D) 2048 BS
- answer: A
- reasoning: The Labour Act, 2074 BS (2017 AD) is the current labour law of Nepal, replacing the earlier Labour Act 2048. It governs employment, working conditions, and labour relations.
- tip: Latest Labour Act = 2074 BS (2017). Replaced the 2048 BS Act. Governs employment terms, working hours, and worker rights in Nepal.

### Q579
- chapter: 10
- topic: Project evaluation
- question: A project is considered economically acceptable when its benefit-cost ratio satisfies:
- options:
  - A) C/B > 1
  - B) B/C = 0
  - C) B/C < 1
  - D) B/C > 1
- answer: D
- reasoning: A benefit-cost ratio greater than 1 (B/C > 1) means the present value of benefits exceeds the present value of costs, so the project is economically justified. B/C < 1 means it should be rejected.
- tip: B/C > 1 → accept (benefits exceed costs). B/C < 1 → reject. B/C = 1 → break-even. Also: NPV > 0 → accept; IRR > required rate → accept.

### Q580
- chapter: 10
- topic: Contract law
- question: A contract obtained through coercion, fraud or misrepresentation is:
- options:
  - A) Voidable at the option of the aggrieved party
  - B) Valid and fully enforceable
  - C) Automatically void from the start
  - D) A criminal offence only
- answer: A
- reasoning: Such a contract is voidable — the wronged party may choose to enforce it or rescind it. (A void contract, by contrast, has no legal effect from the outset, e.g., one with an unlawful object.)
- tip: Coercion/fraud/misrepresentation → voidable (aggrieved party's choice). Unlawful object/consideration → void (no effect from the start). Free consent is essential for validity.

### Q581
- chapter: 10
- topic: Engineering ethics
- question: Informing the public or higher authorities about unethical or illegal conduct by one's employer is known as:
- options:
  - A) Delegation
  - B) Arbitration
  - C) Whistleblowing
  - D) Litigation
- answer: C
- reasoning: Whistleblowing is disclosing an employer's unethical or illegal activities (especially those endangering the public) to authorities or the public. Engineering ethics may require it when public safety is at risk.
- tip: Whistleblowing = exposing employer wrongdoing (esp. public-safety risks). Tied to the engineer's duty to hold public welfare paramount. Arbitration/litigation are dispute-resolution methods.

### Q582
- chapter: 10
- topic: Time value of money
- question: The primary reason present money is worth more than the same amount in the future is:
- options:
  - A) Earning potential, inflation, and opportunity cost together
  - B) Exchange-rate changes
  - C) Government taxation
  - D) Inflation alone
- answer: A
- reasoning: The time value of money arises because money today can be invested to earn returns (earning potential), prices rise over time (inflation), and using it now forgoes other opportunities (opportunity cost). All three combine.
- tip: Time value of money: today's money > future money due to earning potential + inflation + opportunity cost. Basis for NPV, IRR, discounting.

### Q583
- chapter: 10
- topic: Depreciation
- question: Using straight-line depreciation at 20% per year, the annual depreciation on an asset worth Rs 20,000 is:
- options:
  - A) Rs 3,000
  - B) Rs 2,000
  - C) Rs 4,000
  - D) Rs 5,000
- answer: C
- reasoning: Straight-line depreciation at 20% of Rs 20,000 = 0.20 × 20,000 = Rs 4,000 per year. The same amount is charged each year over the asset's life.
- tip: Straight-line depreciation = rate × cost (here 20% × 20,000 = 4,000), constant each year. Declining-balance applies the rate to the reducing book value instead.

### Q584
- chapter: 10
- topic: PERT
- question: The acronym PERT stands for:
- options:
  - A) Process Execution Review Technique
  - B) Project Evaluation and Review Tool
  - C) Program Evaluation and Review Technique
  - D) Project Execution Review Tool
- answer: C
- reasoning: PERT = Program Evaluation and Review Technique, a probabilistic project-scheduling method using three time estimates (optimistic, most likely, pessimistic) to handle uncertainty.
- tip: PERT = Program Evaluation and Review Technique (probabilistic, 3 estimates). CPM = Critical Path Method (deterministic, 1 estimate). Both find the critical path.

### Q585
- chapter: 10
- topic: Engineering economics
- question: When a cash flow increases by a constant amount each period, the series is called a(n):
- options:
  - A) Single payment
  - B) Arithmetic gradient series
  - C) Uniform (annuity) series
  - D) Geometric series
- answer: B
- reasoning: An arithmetic gradient series increases (or decreases) by a constant amount each period (e.g., +Rs 100 every year). A geometric series changes by a constant percentage; a uniform series stays constant.
- tip: Gradient (arithmetic): constant amount change per period. Geometric: constant percentage change. Uniform/annuity: equal payments. Each has its own engineering-economics factor.

# PANA MCQ PRACTICE SUPPLEMENT (new questions, sorted by chapter)

### Q586
- chapter: 1
- topic: AC fundamentals
- question: The time period of an AC waveform is the reciprocal of:
- options:
  - A) Phase
  - B) Voltage
  - C) Current
  - D) Frequency
- answer: D
- reasoning: Period T and frequency f are inverses: T = 1/f. A 50 Hz supply therefore has a period of 1/50 = 20 milliseconds per cycle.
- tip: T = 1/f (period and frequency are reciprocals). 50 Hz → 20 ms. Higher frequency = shorter period.

### Q587
- chapter: 1
- topic: AC fundamentals
- question: The average value of a sinusoidal AC current over one complete cycle is:
- options:
  - A) 0.707 Im
  - B) 0.637 Im
  - C) Zero
  - D) Maximum
- answer: C
- reasoning: Over a full cycle the positive and negative half-waves are symmetric and cancel, giving an average of zero. The 0.637·Im figure is the average over only the positive half-cycle.
- tip: Sine average over full cycle = 0 (symmetry). Average over half cycle = 0.637·Im. RMS = 0.707·Im. Read "full cycle" vs "half cycle" carefully.

### Q588
- chapter: 1
- topic: Three-phase systems
- question: A three-phase system is preferred over single-phase mainly because of:
- options:
  - A) Simpler wiring
  - B) Lower power
  - C) Constant power and higher efficiency
  - D) More losses
- answer: C
- reasoning: In a balanced three-phase system the instantaneous total power is constant (smooth, no pulsation), and it transmits more power with less conductor material, giving higher efficiency. This suits industrial loads and motors.
- tip: Three-phase advantages: constant power delivery, higher efficiency, less conductor for the same power, smoother motor torque. Used for industrial loads.

### Q589
- chapter: 1
- topic: Semiconductor materials
- question: Which of the following is an example of a semiconductor material?
- options:
  - A) Rubber
  - B) Glass
  - C) Copper
  - D) Silicon
- answer: D
- reasoning: Silicon (and germanium) are semiconductors — their conductivity lies between conductors and insulators and can be controlled by doping. Copper is a conductor; glass and rubber are insulators.
- tip: Semiconductors: silicon, germanium. Conductors: copper, silver, aluminium. Insulators: glass, rubber, mica. Silicon dominates modern electronics.

### Q590
- chapter: 1
- topic: BJT terminals
- question: A BJT (bipolar junction transistor) has how many terminals?
- options:
  - A) 5
  - B) 3
  - C) 2
  - D) 4
- answer: B
- reasoning: A BJT has three terminals — emitter, base and collector. Current through the small base controls the larger collector-emitter current, enabling amplification and switching.
- tip: BJT = 3 terminals (Emitter, Base, Collector). Two junctions (BE, BC). MOSFET also has 3 main terminals (Gate, Drain, Source), sometimes a 4th body terminal.

### Q591
- chapter: 1
- topic: Signal generators
- question: An oscillator generates which type of output?
- options:
  - A) Random noise
  - B) DC output only
  - C) Damped oscillations only
  - D) Continuous (sustained) oscillations
- answer: D
- reasoning: An oscillator produces continuous, sustained periodic oscillations without an external input signal, using positive feedback to maintain them. Damped oscillations would die out; an oscillator keeps them going.
- tip: Oscillator: sustained oscillations via positive feedback (Barkhausen criterion: loop gain ≥ 1, phase = 0/360°). Converts DC supply into an AC waveform.

### Q592
- chapter: 1
- topic: RC oscillator
- question: An RC oscillator uses which components to set its frequency?
- options:
  - A) Resistor and inductor
  - B) Transformer
  - C) Resistor and capacitor
  - D) Capacitor and inductor
- answer: C
- reasoning: An RC oscillator (e.g., phase-shift or Wien-bridge) uses resistor-capacitor networks to set the frequency and phase shift. LC oscillators use inductor-capacitor tanks instead, for higher frequencies.
- tip: RC oscillator: R and C (audio/low frequency, e.g. phase-shift, Wien bridge). LC oscillator: L and C (radio frequency, e.g. Hartley, Colpitts). Crystal: highest stability.

### Q593
- chapter: 1
- topic: Oscillator feedback
- question: The feedback used in an oscillator is:
- options:
  - A) Negative
  - B) Random
  - C) Positive (regenerative)
  - D) Zero
- answer: C
- reasoning: Oscillators use positive (regenerative) feedback so the output reinforces the input, sustaining oscillations. Amplifiers typically use negative feedback for stability. The Barkhausen criterion governs sustained oscillation.
- tip: Oscillator = positive feedback (sustains oscillation). Amplifier = negative feedback (stability, lower distortion). Barkhausen: loop gain = 1, total phase = 360°.

### Q594
- chapter: 1
- topic: Crossover distortion
- question: Crossover distortion occurs in which type of amplifier?
- options:
  - A) Class A
  - B) Class C
  - C) Class AB only after biasing
  - D) Class B
- answer: D
- reasoning: Crossover distortion occurs in Class B push-pull amplifiers at the point where one transistor turns off and the other turns on, because each needs ~0.7 V to conduct, leaving a dead zone. Class AB biases slightly to remove it.
- tip: Crossover distortion = Class B (transistor handover near zero crossing). Fix: Class AB (slight forward bias keeps both transistors near conduction). Class A has none.

### Q595
- chapter: 1
- topic: Maximum power transfer
- question: In an AC circuit, maximum power is transferred to the load when the load impedance equals:
- options:
  - A) The source impedance
  - B) Zero
  - C) Infinity
  - D) The complex conjugate of the source impedance
- answer: D
- reasoning: For AC, maximum power transfer occurs when the load impedance is the complex conjugate of the source impedance (Z_L = Z_S*) — the resistances match and the reactances cancel. For purely resistive DC, this reduces to R_L = R_S.
- tip: AC max power transfer: Z_L = Z_S* (conjugate match — reactances cancel). DC: R_L = R_S. Efficiency at match is still only 50%.

### Q597
- chapter: 2
- topic: Boolean variables
- question: A Boolean variable can take which values?
- options:
  - A) 0, 1, 2
  - B) Any value
  - C) −1, 0, 1
  - D) 0 and 1 only
- answer: D
- reasoning: A Boolean variable is binary — it holds only 0 (false/low) or 1 (true/high). This two-valued logic is the foundation of all digital circuits.
- tip: Boolean variable = 0 or 1 only (two-valued logic). Fuzzy logic, by contrast, allows any value between 0 and 1 (degrees of truth).

### Q598
- chapter: 2
- topic: SOP and POS
- question: In digital logic, "SOP" stands for:
- options:
  - A) Set of Pulses
  - B) Series of Pulses
  - C) System of Programs
  - D) Sum of Products
- answer: D
- reasoning: SOP (Sum of Products) expresses a Boolean function as ORed AND-terms (e.g., AB + CD). POS (Product of Sums) is the dual — ANDed OR-terms. Both are standard canonical forms.
- tip: SOP = Sum of Products (OR of ANDs, e.g. AB+CD). POS = Product of Sums (AND of ORs). K-maps usually yield SOP from grouping 1s.

### Q599
- chapter: 2
- topic: Full adder outputs
- question: A full adder has how many outputs?
- options:
  - A) 2
  - B) 1
  - C) 3
  - D) 4
- answer: A
- reasoning: A full adder produces two outputs — Sum and Carry-out — from three inputs (A, B and Carry-in). It can be built from two half adders plus an OR gate.
- tip: Full adder: 3 inputs (A, B, Cin), 2 outputs (Sum, Cout). Half adder: 2 inputs, 2 outputs (no carry-in). Full adder = 2 half adders + OR.

### Q600
- chapter: 2
- topic: Edge-triggered flip-flops
- question: An edge-triggered flip-flop changes state on the:
- options:
  - A) Clock level (high or low)
  - B) Clock edge (transition)
  - C) Data input only
  - D) Reset signal only
- answer: B
- reasoning: An edge-triggered flip-flop responds only at the instant of a clock transition (rising or falling edge), not while the clock is held at a level. This precise timing avoids the race-around problem of level-triggered designs.
- tip: Edge-triggered: changes on clock transition (↑ or ↓), precise timing. Level-triggered (latch): responds while clock is at a level (transparent). Edge triggering avoids race-around.

### Q601
- chapter: 2
- topic: Control unit
- question: The control unit of a CPU performs:
- options:
  - A) Control and coordination of operations
  - B) Arithmetic operations
  - C) Data storage
  - D) Logic operations
- answer: A
- reasoning: The control unit directs and coordinates the CPU's operations — fetching, decoding instructions, and generating control signals to the ALU, registers and memory. The ALU does arithmetic/logic; registers store data.
- tip: Control unit: directs/coordinates (fetch-decode, control signals). ALU: arithmetic + logic. Registers: fast storage. Together they form the CPU.

### Q602
- chapter: 2
- topic: Assembly language
- question: Assembly language is:
- options:
  - A) A high-level language
  - B) The same as machine code
  - C) Machine independent
  - D) Machine dependent (low-level)
- answer: D
- reasoning: Assembly language is a low-level, machine-dependent language — its mnemonics map directly to a specific processor's instruction set, so code written for one CPU architecture won't run on another. An assembler translates it to machine code.
- tip: Assembly = low-level, machine-dependent (CPU-specific mnemonics). High-level languages (C, Python) are machine-independent (portable). Assembler converts assembly → machine code.

### Q603
- chapter: 4
- topic: Serial vs parallel communication
- question: Parallel communication transfers data:
- options:
  - A) One bit at a time
  - B) Randomly
  - C) Multiple bits simultaneously
  - D) Serially over one wire
- answer: C
- reasoning: Parallel communication sends multiple bits at once over separate lines (fast over short distances), while serial sends one bit at a time over a single line (better for long distances, fewer wires).
- tip: Parallel: many bits at once, multiple wires, fast but short range (old printer ports). Serial: one bit at a time, fewer wires, long distance (USB, UART). Modern high-speed links are serial.

### Q604
- chapter: 4
- topic: Interrupt processing
- question: When an interrupt is processed, the CPU:
- options:
  - A) Only saves context
  - B) Only executes the ISR
  - C) Shuts down
  - D) Saves context, executes the ISR, then returns to the main program
- answer: D
- reasoning: Interrupt handling involves saving the current context (program counter and flags), executing the interrupt service routine, then restoring context to resume the main program where it left off.
- tip: Interrupt cycle: save context → run ISR → restore context → resume main program. The interrupt vector gives the ISR address. Transparent to the interrupted program.

### Q605
- chapter: 4
- topic: Interrupt latency
- question: Interrupt latency is defined as the:
- options:
  - A) Memory access time
  - B) Delay between an interrupt request and the start of its response
  - C) Execution time of the whole program
  - D) Clock period
- answer: B
- reasoning: Interrupt latency is the time from when an interrupt is raised to when its service routine begins executing. Lower latency is critical for real-time and embedded systems.
- tip: Interrupt latency = delay from request to ISR start. Lower = better for real-time. Affected by current instruction completion, context saving, and interrupt priority.

### Q606
- chapter: 4
- topic: Interrupt-driven I/O
- question: Compared to polling, interrupt-driven I/O is:
- options:
  - A) Simpler but wasteful
  - B) More time consuming
  - C) Slower
  - D) More efficient (CPU not tied up waiting)
- answer: D
- reasoning: In interrupt-driven I/O the device signals the CPU only when it needs attention, freeing the CPU for other work. Polling wastes CPU cycles by repeatedly checking device status (busy-waiting).
- tip: Interrupt-driven I/O: device signals CPU when ready (efficient). Polling: CPU repeatedly checks status (wasteful busy-wait). DMA: bypasses CPU entirely for bulk transfer.

### Q607
- chapter: 4
- topic: Memory hierarchy basis
- question: The memory hierarchy is organized based on the trade-off between:
- options:
  - A) Colour and shape
  - B) Brand and model
  - C) Voltage and current
  - D) Speed and cost (and size)
- answer: D
- reasoning: The memory hierarchy balances speed against cost and capacity: fast memory (registers, cache) is expensive and small, while cheap memory (disk) is large but slow. Levels are arranged to give fast average access affordably.
- tip: Memory hierarchy trade-off: speed vs cost vs capacity. Registers (fast, costly, tiny) → cache → RAM → SSD → HDD (slow, cheap, huge). Locality makes it work.

### Q608
- chapter: 3
- topic: C tokens
- question: Which of the following is NOT a C token?
- options:
  - A) Variable
  - B) Operator
  - C) Keyword
  - D) Identifier
- answer: A
- reasoning: C tokens are the smallest units the compiler recognizes: keywords, identifiers, constants, strings, operators and punctuation. "Variable" is a programming concept built from tokens (an identifier with a type), not a token category itself.
- tip: C tokens: keywords, identifiers, constants, string literals, operators, special symbols. A "variable" is an identifier used to name storage — not a separate token type.

### Q609
- chapter: 3
- topic: String functions
- question: Which C library function returns the length of a string?
- options:
  - A) strcmp()
  - B) strcpy()
  - C) strlen()
  - D) strcat()
- answer: C
- reasoning: strlen() returns the number of characters in a string up to (but excluding) the null terminator. strcpy copies, strcmp compares, and strcat concatenates strings. All are in string.h.
- tip: string.h: strlen (length), strcpy (copy), strcmp (compare), strcat (concatenate), strstr (search). strlen excludes the '\0' terminator.

### Q610
- chapter: 3
- topic: File positioning functions
- question: Which C function reports the current position of the file pointer?
- options:
  - A) fseek()
  - B) rewind()
  - C) ftell()
  - D) fprintf()
- answer: C
- reasoning: ftell() returns the current byte offset of the file pointer. fseek() moves it to a specified position, and rewind() resets it to the beginning. These manage random file access.
- tip: File positioning: ftell (get position), fseek (set position), rewind (go to start). fseek(fp, 0, SEEK_END) + ftell gives file size.

### Q611
- chapter: 3
- topic: Random file access
- question: Random file access means the ability to:
- options:
  - A) Access records only in sequence
  - B) Access only the first record
  - C) Access files in random order of names
  - D) Access any record directly without reading preceding ones
- answer: D
- reasoning: Random (direct) access lets a program jump straight to any record/position in a file using fseek, without reading everything before it. Sequential access must read records in order from the start.
- tip: Random/direct access: jump to any position (fseek), fast lookups. Sequential access: read in order from start (slower for distant records). Disks support random; tapes are sequential.

### Q612
- chapter: 3
- topic: Constructor naming
- question: In C++, a constructor's name must be the same as the:
- options:
  - A) File name
  - B) Function name
  - C) Object name
  - D) Class name
- answer: D
- reasoning: A constructor must have exactly the same name as its class and has no return type. It is called automatically when an object is created, to initialize it.
- tip: Constructor: same name as class, no return type, auto-called on object creation. Destructor: ~ClassName(), auto-called on destruction.

### Q613
- chapter: 3
- topic: setw manipulator
- question: The setw() manipulator in C++ is used to set the:
- options:
  - A) Text alignment
  - B) Precision
  - C) Field width of output
  - D) Fill character
- answer: C
- reasoning: setw() sets the minimum field width for the next output item. setprecision() controls decimal digits and setfill() sets the padding character. All are in <iomanip>.
- tip: <iomanip>: setw (field width), setprecision (decimal digits), setfill (pad character). setw applies to the very next output only.

### Q614
- chapter: 3
- topic: STL iterators
- question: STL iterators are used to:
- options:
  - A) Point to and traverse elements in a container
  - B) Store data
  - C) Delete containers
  - D) Sort data only
- answer: A
- reasoning: Iterators act like generalized pointers that point to elements in an STL container and allow traversal (begin() to end()). They let algorithms work uniformly across different container types.
- tip: STL iterators = generalized pointers to container elements. begin()/end() bound the range. They decouple algorithms from container internals.

### Q615
- chapter: 4
- topic: Control memory
- question: Control memory is used in a:
- options:
  - A) Hardwired control unit
  - B) Register file
  - C) Cache memory
  - D) Microprogrammed control unit
- answer: D
- reasoning: A microprogrammed control unit stores its control signals as microinstructions in a special control memory. A hardwired control unit uses fixed logic gates instead, with no control memory.
- tip: Microprogrammed control: uses control memory (microinstructions, flexible, slower — CISC). Hardwired control: fixed logic (fast — RISC). Control memory is unique to microprogramming.

### Q616
- chapter: 4
- topic: Instruction format
- question: The instruction format of a processor defines the:
- options:
  - A) Cache size
  - B) Instruction speed
  - C) Memory size
  - D) Instruction length and its fields (opcode, operands)
- answer: D
- reasoning: An instruction format specifies how an instruction's bits are divided into fields — the opcode (operation) and operand fields (registers, addresses, immediate values) — and the total instruction length.
- tip: Instruction format = opcode field + operand field(s), and length. Fixed-length formats (RISC) simplify decoding; variable-length (CISC) are more flexible.

### Q617
- chapter: 4
- topic: Addressing mode
- question: The addressing mode of an instruction specifies:
- options:
  - A) The cache mapping
  - B) The CPU speed
  - C) How the operand's location (address) is determined
  - D) The instruction opcode
- answer: C
- reasoning: The addressing mode tells the CPU how to compute the effective address of an operand — directly, via a register, indirectly, indexed, etc. It affects flexibility and instruction length.
- tip: Addressing mode = how the operand address is found (immediate, direct, indirect, register, indexed, base+offset). More modes = more flexible but more complex decoding.

### Q618
- chapter: 4
- topic: Cache replacement
- question: A cache replacement algorithm decides:
- options:
  - A) The CPU speed
  - B) The cache size
  - C) The instruction format
  - D) Which block to remove when the cache is full
- answer: D
- reasoning: When the cache is full and a new block must be loaded, the replacement algorithm (LRU, FIFO, random) chooses which existing block to evict. A good choice keeps frequently-used data in cache.
- tip: Replacement algorithms (LRU, FIFO, random) pick the victim block on a miss when the cache/set is full. LRU exploits temporal locality and avoids Belady's anomaly.

### Q619
- chapter: 4
- topic: I/O module
- question: An I/O module acts as:
- options:
  - A) Cache
  - B) The CPU
  - C) Main memory
  - D) An interface between the CPU and I/O devices
- answer: D
- reasoning: An I/O module (interface/controller) sits between the CPU/bus and peripheral devices, handling data buffering, control signals and speed/format differences, so the CPU doesn't talk to devices directly.
- tip: I/O module = interface between CPU and devices (buffering, control, format conversion). Bridges the speed gap between fast CPU and slow peripherals.

### Q620
- chapter: 4
- topic: Storage permanence
- question: "Storage permanence" (non-volatility) refers to:
- options:
  - A) Address mapping
  - B) Data retention without power
  - C) Access speed
  - D) Storage capacity
- answer: B
- reasoning: Storage permanence means data is retained even when power is removed — the property of non-volatile memory (ROM, flash, disk). Volatile memory (RAM) loses its contents on power-off.
- tip: Non-volatile (permanent): ROM, flash, SSD, HDD — keep data without power. Volatile: RAM, cache — lose data on power-off. "Permanence" = non-volatility.

### Q621
- chapter: 5
- topic: Network history
- question: What was the name of the first computer network (precursor to the internet)?
- options:
  - A) ARPANET
  - B) ASAPNET
  - C) CNNET
  - D) NSFNET
- answer: A
- reasoning: ARPANET, funded by the US Department of Defense's ARPA in 1969, was the first packet-switched network and the direct ancestor of the modern internet. NSFNET came later and helped expand it.
- tip: ARPANET (1969) = first packet-switched network, ancestor of the internet. It pioneered TCP/IP. NSFNET later connected universities and broadened access.

### Q622
- chapter: 5
- topic: Gigabit Ethernet
- question: Which of the following are Gigabit Ethernet standards?
- options:
  - A) 1000BASE-SX only
  - B) 1000BASE-LX only
  - C) 1000BASE-CX only
  - D) 1000BASE-LX, CX, and SX (all of them)
- answer: D
- reasoning: Gigabit Ethernet (1 Gbps) includes several physical-layer variants: 1000BASE-LX (long-wavelength fibre), SX (short-wavelength fibre), CX (short copper) and T (twisted pair). The "1000" denotes 1000 Mbps.
- tip: Gigabit Ethernet: 1000BASE-T (copper, common), -SX/-LX (fibre), -CX (short copper). "1000" = 1 Gbps. IEEE 802.3 family.

### Q623
- chapter: 5
- topic: IDS/IPS
- question: In the context of IDS/IPS, a "signature" refers to:
- options:
  - A) A digital identity certificate
  - B) A user authentication credential
  - C) A defined pattern of a known attack
  - D) Normal baseline network behaviour
- answer: C
- reasoning: In intrusion detection/prevention, a signature is a defined pattern (attack-definition) that matches known malicious activity. Signature-based detection flags traffic matching these patterns; anomaly-based detection compares against normal baselines instead.
- tip: IDS/IPS signature = known-attack pattern (signature-based detection). Anomaly-based detection compares against a normal baseline instead. IDS detects/alerts; IPS also blocks.

### Q624
- chapter: 5
- topic: Network scope
- question: A data communication network within a single building or campus is called a:
- options:
  - A) WAN
  - B) PAN
  - C) LAN
  - D) MAN
- answer: C
- reasoning: A LAN (Local Area Network) covers a limited area such as a building or campus. PAN is personal (a few metres), MAN spans a city, and WAN covers large geographic regions like countries.
- tip: By scope: PAN (personal, ~10 m) < LAN (building/campus) < MAN (city) < WAN (country/global). Bluetooth = PAN; the internet = WAN.

### Q625
- chapter: 5
- topic: Network edge devices
- question: Which of the following is NOT a network edge device?
- options:
  - A) PC
  - B) Switch
  - C) Server
  - D) Smartphone
- answer: B
- reasoning: Network edge devices are end systems (hosts) that originate or consume data — PCs, smartphones, servers. A switch is a core/intermediary device that forwards data between hosts; it is not an end system.
- tip: Edge devices = end hosts (PC, phone, server). Core devices = switches, routers (forward data between hosts). The "edge" is where users connect.

### Q626
- chapter: 5
- topic: Time division multiplexing
- question: If a link transmits 4000 frames per second and each TDM time slot holds 8 bits, the transmission rate of one channel is:
- options:
  - A) 500 kbps
  - B) 32 kbps
  - C) 32 bps
  - D) 500 bps
- answer: B
- reasoning: Each channel sends one 8-bit slot per frame, and there are 4000 frames per second, so the per-channel rate = 4000 × 8 = 32,000 bits/s = 32 kbps.
- tip: TDM channel rate = frames/sec × bits/slot. Here 4000 × 8 = 32 kbps. Total link rate = that × number of channels per frame.

### Q627
- chapter: 5
- topic: Error types
- question: When two or more bits in a data unit are changed during transmission, the error is called a:
- options:
  - A) Inverted error
  - B) Burst error
  - C) Single-bit error
  - D) Random error
- answer: B
- reasoning: A burst error is when two or more bits in a data unit are corrupted (often consecutive bits affected by noise). A single-bit error changes only one bit. Burst errors are common on noisy channels and are handled by CRC and interleaving.
- tip: Single-bit error: one bit flipped. Burst error: 2+ bits changed (often contiguous). CRC detects bursts; interleaving spreads them so codes can correct them.

### Q628
- chapter: 5
- topic: Piggybacking
- question: The technique of temporarily delaying outgoing acknowledgements so they can be attached to the next outgoing data frame is called:
- options:
  - A) Pipelining
  - B) Cyclic redundancy check
  - C) Piggybacking
  - D) Flooding
- answer: C
- reasoning: Piggybacking improves efficiency by carrying the acknowledgement for received data inside the next outgoing data frame, instead of sending a separate ACK frame. This reduces overhead in bidirectional communication.
- tip: Piggybacking = attach an ACK to an outgoing data frame (saves a separate ACK frame). Used in sliding-window protocols for efficient two-way data flow.

### Q629
- chapter: 5
- topic: Data link sublayers
- question: Which data-link sublayer performs functions that depend on the type of transmission medium?
- options:
  - A) Media Access Control (MAC) sublayer
  - B) Network interface sublayer
  - C) Logical Link Control (LLC) sublayer
  - D) Error control sublayer
- answer: A
- reasoning: The MAC (Media Access Control) sublayer handles medium-dependent functions — how devices access the shared physical medium (CSMA/CD, CSMA/CA), framing and physical addressing. The LLC sublayer is medium-independent (flow and error control).
- tip: Data link sublayers: LLC (medium-independent: flow/error control) and MAC (medium-dependent: channel access, MAC addressing). MAC handles CSMA/CD, CSMA/CA.

### Q630
- chapter: 5
- topic: ARQ
- question: Automatic Repeat reQuest (ARQ) error management is provided by which sublayer?
- options:
  - A) Application sublayer
  - B) Media Access Control (MAC) sublayer
  - C) Logical Link Control (LLC) sublayer
  - D) Network interface sublayer
- answer: C
- reasoning: ARQ (retransmission of lost or corrupted frames using acknowledgements and timeouts) is a flow/error-control function handled by the LLC sublayer, which is independent of the physical medium.
- tip: ARQ (Stop-and-Wait, Go-Back-N, Selective Repeat) = LLC sublayer (error/flow control via retransmission). Detects loss by timeout/NAK and resends.

### Q631
- chapter: 5
- topic: Router addressing
- question: A router receives a packet with destination address 132.7.21.84 (Class B, default mask). The network address is:
- options:
  - A) 21.84.0.0
  - B) 132.0.0.0
  - C) 132.7.21.0
  - D) 132.7.0.0
- answer: D
- reasoning: 132 falls in the Class B range (128–191), whose default mask is /16 (255.255.0.0). The network portion is the first two octets, so the network address is 132.7.0.0.
- tip: Class B default mask = /16 → first 2 octets are the network. 132.7.21.84 → network 132.7.0.0. Class A = /8, Class C = /24.

### Q632
- chapter: 5
- topic: Slotted ALOHA
- question: The maximum channel throughput (efficiency) of slotted ALOHA is approximately:
- options:
  - A) 100%
  - B) 18%
  - C) 37%
  - D) 50%
- answer: C
- reasoning: Slotted ALOHA achieves a maximum efficiency of about 37% (1/e), double that of pure ALOHA (~18%). Synchronizing transmissions to time slots halves the collision window.
- tip: Pure ALOHA ≈ 18% max throughput. Slotted ALOHA ≈ 37% (1/e). Slotting halves the vulnerable collision period, doubling efficiency.

### Q633
- chapter: 5
- topic: SCTP
- question: SCTP (a transport-layer protocol) stands for:
- options:
  - A) Dynamic Host Configuration Protocol
  - B) Stream Control Transmission Protocol
  - C) Internet Control Message Protocol
  - D) Neighbor Discovery Protocol
- answer: B
- reasoning: SCTP (Stream Control Transmission Protocol) is a transport-layer protocol combining features of TCP (reliability) and UDP (message orientation), supporting multi-streaming and multi-homing. It is used in telephony signalling.
- tip: SCTP = Stream Control Transmission Protocol (reliable, message-oriented, multi-streaming/multi-homing). A transport-layer alternative to TCP/UDP.

### Q634
- chapter: 5
- topic: TCP/IP link layer
- question: Which of the following does NOT belong to the Link layer of the TCP/IP model?
- options:
  - A) IEEE 802.11
  - B) IP
  - C) DSL
  - D) SONET
- answer: B
- reasoning: IP is an Internet (network) layer protocol, not a link-layer technology. DSL, SONET and 802.11 (Wi-Fi) are all link/physical-layer technologies that carry IP packets.
- tip: TCP/IP Link layer: Ethernet, Wi-Fi (802.11), DSL, SONET. Internet layer: IP, ICMP, ARP. IP rides on top of the link layer.

### Q635
- chapter: 5
- topic: Windows sockets
- question: The socket-style networking API for Windows is called:
- options:
  - A) wins
  - B) Winsock
  - C) wsock
  - D) sockwi
- answer: B
- reasoning: Winsock (Windows Sockets) is the standard API on Windows for network programming, based on the Berkeley sockets model. It provides functions for TCP/UDP communication.
- tip: Winsock = Windows Sockets API (Berkeley-sockets style for Windows). Sockets = endpoints for network communication (IP + port).

### Q636
- chapter: 5
- topic: UDP characteristics
- question: UDP is called a connectionless protocol because:
- options:
  - A) It establishes a handshake first
  - B) Each UDP packet is treated independently by the transport layer
  - C) It guarantees delivery
  - D) It orders packets
- answer: B
- reasoning: UDP is connectionless — it sends each datagram independently with no handshake, no connection state, and no guarantee of delivery or order. This makes it fast and low-overhead for real-time use.
- tip: UDP: connectionless (no handshake, each packet independent, no delivery guarantee), fast. TCP: connection-oriented (3-way handshake, reliable, ordered).

### Q637
- chapter: 6
- topic: Turing machine variants
- question: A multi-tape Turing machine, compared to a single-tape Turing machine, is:
- options:
  - A) Less powerful
  - B) More powerful (recognizes more languages)
  - C) Equal in computational power but more efficient
  - D) Unable to compute
- answer: C
- reasoning: A multi-tape TM recognizes exactly the same languages as a single-tape TM (equal power), but can be more efficient (fewer steps) because it accesses several tapes simultaneously. Any multi-tape TM can be simulated by a single-tape one.
- tip: Multi-tape TM = same power as single-tape (both Turing-complete), just faster. More tapes improve efficiency, not computational capability.

### Q638
- chapter: 6
- topic: Raster vs vector display
- question: Vector (random-scan) displays draw images using:
- options:
  - A) Lines (drawn directly between points)
  - B) Dots in a grid
  - C) Bitmaps
  - D) Pixels
- answer: A
- reasoning: Vector/random-scan displays draw images as lines directly between endpoints (good for line drawings like CAD/oscilloscopes). Raster displays instead light up a grid of pixels stored in a frame buffer.
- tip: Vector/random-scan: draws lines directly (smooth lines, no pixelation, old CAD/scopes). Raster: pixel grid in a frame buffer (photos, modern displays).

### Q639
- chapter: 6
- topic: Line clipping algorithms
- question: Compared to the Cohen-Sutherland algorithm, the Liang-Barsky line-clipping algorithm is:
- options:
  - A) Used only for circles
  - B) More efficient (fewer intersection calculations)
  - C) Slower
  - D) Used only for polygons
- answer: B
- reasoning: Liang-Barsky is generally more efficient than Cohen-Sutherland because it uses a parametric representation and computes intersections only when necessary, reducing redundant clipping calculations. Both clip lines against a rectangular window.
- tip: Line clipping: Cohen-Sutherland (region outcodes, simple) vs Liang-Barsky (parametric, faster, fewer intersections). Polygon clipping: Sutherland-Hodgman.

### Q640
- chapter: 6
- topic: Viewing transformation
- question: In the graphics viewing pipeline, the viewing transformation maps:
- options:
  - A) Screen to world coordinates
  - B) World coordinates to viewing (camera) coordinates
  - C) View to object
  - D) Pixels to colours
- answer: B
- reasoning: The viewing transformation converts world coordinates into the viewing/camera coordinate system (positioning the scene relative to the viewer). The overall pipeline goes object → world → view → screen coordinates.
- tip: Graphics pipeline: object → world (modeling) → view (viewing transform) → screen (projection + viewport). Viewing transform positions the scene relative to the camera.

### Q641
- chapter: 6
- topic: Multi-track Turing machine
- question: A multi-track Turing machine has:
- options:
  - A) No tape
  - B) Multiple tracks on a single tape (read together by one head)
  - C) Multiple separate tapes
  - D) Multiple heads on different tapes
- answer: B
- reasoning: A multi-track TM has one tape divided into several parallel tracks, all read by a single head at each position (one cell holds a tuple of symbols). It is equivalent in power to a standard TM. This differs from a multi-tape TM (separate tapes, separate heads).
- tip: Multi-track TM: one tape, several tracks, one head reads all tracks per cell. Multi-tape TM: separate tapes + heads. Both equal a standard TM in power.

### Q642
- chapter: 7
- topic: Radix sort
- question: Radix sort is based on:
- options:
  - A) Sorting by individual digits (digit by digit)
  - B) Swapping adjacent elements
  - C) Comparisons
  - D) Tree structures
- answer: A
- reasoning: Radix sort is a non-comparison sort that processes numbers digit by digit (using a stable sub-sort like counting sort for each digit position), achieving O(d·n) time. It does not compare whole keys directly.
- tip: Radix sort: non-comparison, sorts digit by digit (LSD or MSD), O(d·n). Counting sort and bucket sort are also non-comparison. Beats the O(n log n) comparison-sort bound for fixed-width keys.

### Q643
- chapter: 7
- topic: Exchange sort
- question: "Exchange sort" is another name for:
- options:
  - A) Heap sort
  - B) Bubble sort
  - C) Quick sort
  - D) Merge sort
- answer: B
- reasoning: Bubble sort is also called exchange sort because it repeatedly compares adjacent elements and exchanges (swaps) them if out of order, "bubbling" the largest to the end each pass. It runs in O(n²).
- tip: Bubble sort = exchange sort (swaps adjacent out-of-order pairs), O(n²). Selection sort = repeated minimum selection. Insertion sort = builds sorted prefix.

### Q644
- chapter: 7
- topic: Hashing collision
- question: In hashing, a collision occurs when:
- options:
  - A) A key is missing
  - B) The table is empty
  - C) The hash table is full
  - D) Two different keys map to the same location
- answer: D
- reasoning: A collision happens when the hash function maps two distinct keys to the same table index. It is resolved by techniques such as chaining (linked lists) or open addressing (probing).
- tip: Collision = two keys hash to the same slot. Resolve by chaining (lists per slot) or open addressing (linear/quadratic probing, double hashing). Good hash functions minimize collisions.

### Q645
- chapter: 7
- topic: Mutex
- question: A mutex allows:
- options:
  - A) Multiple simultaneous access
  - B) Single access at a time (one owner)
  - C) No access
  - D) Read-only access only
- answer: B
- reasoning: A mutex (mutual exclusion lock) allows only one thread to hold it and enter the critical section at a time, ensuring exclusive access. A counting semaphore, by contrast, can allow several threads up to its count.
- tip: Mutex: single owner, exclusive access (lock/unlock by same thread). Counting semaphore: allows N concurrent accesses. Binary semaphore ≈ mutex but ownership differs.

### Q646
- chapter: 7
- topic: Producer-consumer
- question: The producer-consumer problem is an example of a:
- options:
  - A) Deadlock problem
  - B) Synchronization problem
  - C) Scheduling problem
  - D) Paging problem
- answer: B
- reasoning: The producer-consumer (bounded-buffer) problem is a classic synchronization problem: the producer and consumer must coordinate access to a shared buffer so the producer doesn't overfill it and the consumer doesn't read from it empty. Solved with semaphores/mutexes.
- tip: Producer-consumer = synchronization (bounded buffer). Solved with semaphores (empty, full) + mutex. Other classics: readers-writers, dining philosophers.

### Q647
- chapter: 7
- topic: Demand paging
- question: In demand paging, a page is loaded into memory:
- options:
  - A) Always at startup
  - B) Randomly
  - C) In advance (prepaging all pages)
  - D) Only when it is needed (on a page fault)
- answer: D
- reasoning: Demand paging loads a page into RAM only when the process references it and it isn't already present (a page fault). This avoids loading unused pages, saving memory and startup time.
- tip: Demand paging: load page on first reference (page fault), lazy loading. Saves memory by not loading unused pages. Too many faults → thrashing.

### Q648
- chapter: 7
- topic: FIFO page replacement
- question: The FIFO page-replacement algorithm removes:
- options:
  - A) The most recently used page
  - B) The oldest page (first loaded)
  - C) The least recently used page
  - D) A random page
- answer: B
- reasoning: FIFO replaces the page that has been in memory the longest (the one loaded earliest), regardless of usage. It is simple but can suffer Belady's anomaly (more frames causing more faults).
- tip: FIFO: evict oldest-loaded page (queue order), can show Belady's anomaly. LRU: evict least-recently-used (better, no anomaly). Optimal: evict page used farthest in future.

### Q649
- chapter: 7
- topic: Operating system role
- question: An operating system primarily acts as:
- options:
  - A) A compiler
  - B) An application program
  - C) An interface between the user/applications and the hardware
  - D) Hardware
- answer: C
- reasoning: The OS is system software that sits between users/applications and the hardware, managing resources (CPU, memory, I/O, files) and providing a convenient, safe interface to the machine.
- tip: OS = interface/resource manager between users-apps and hardware. Manages processes, memory, files, I/O, security. Examples: Linux, Windows, macOS.

### Q650
- chapter: 8
- topic: Software characteristics
- question: Unlike hardware, software does not wear out, but it:
- options:
  - A) Physically shrinks
  - B) Never changes
  - C) Becomes faster over time
  - D) Degrades (deteriorates) due to repeated changes
- answer: D
- reasoning: Software has no physical parts to wear out, but over time repeated modifications and patches introduce defects and increase complexity, degrading its quality — described by the software "decay" or deterioration curve. Hardware follows a bathtub failure curve instead.
- tip: Software doesn't wear out (no physical parts) but deteriorates from repeated changes (maintenance introduces bugs, raises complexity). Hardware wears out physically (bathtub curve).

### Q651
- chapter: 8
- topic: Prototype model
- question: The prototype software process model is most suitable when:
- options:
  - A) The system is trivial
  - B) Requirements are clearly known upfront
  - C) The project is very small
  - D) Requirements are unclear or evolving
- answer: D
- reasoning: The prototype model suits projects where requirements are vague or likely to change — a working prototype is built early to elicit feedback and refine requirements before final development. Waterfall suits clear, fixed requirements.
- tip: Prototype model: best when requirements are unclear/evolving (build-feedback-refine). Waterfall: best when requirements are well-defined and stable upfront.

### Q652
- chapter: 8
- topic: Functional vs non-functional requirements
- question: Which of the following is a non-functional requirement?
- options:
  - A) Search operation
  - B) System performance (e.g., response time)
  - C) Data processing function
  - D) Login function
- answer: B
- reasoning: Non-functional requirements describe how well the system performs — qualities like performance, reliability, security, usability. Functional requirements describe what the system does (specific features like login or search).
- tip: Functional = what it does (features: login, search). Non-functional = how well (performance, security, reliability, scalability). NFRs are quality attributes.

### Q653
- chapter: 8
- topic: SRS
- question: In software engineering, "SRS" stands for:
- options:
  - A) System Requirement Structure
  - B) Software Runtime Software
  - C) System Resource Sheet
  - D) Software Requirement Specification
- answer: D
- reasoning: The SRS (Software Requirement Specification) is a formal document that describes all functional and non-functional requirements of a system, serving as the agreement between client and developers and the basis for design.
- tip: SRS = Software Requirement Specification (complete functional + non-functional requirements). The contract between stakeholders and the team; basis for design and testing.

### Q654
- chapter: 8
- topic: Design heuristic
- question: A design heuristic is best described as a:
- options:
  - A) Compiler
  - B) Program
  - C) Formal algorithm
  - D) Rule of thumb (guideline based on experience)
- answer: D
- reasoning: A design heuristic is a practical rule of thumb derived from experience that guides design decisions (e.g., "aim for high cohesion and low coupling"). It is a guideline, not a guaranteed algorithm.
- tip: Design heuristic = experience-based rule of thumb (e.g., high cohesion, low coupling). Guides good design but isn't a strict algorithm. Modularity/abstraction are key design concepts.

### Q655
- chapter: 8
- topic: CMMI
- question: CMMI (Capability Maturity Model Integration) is used for:
- options:
  - A) Deployment automation
  - B) Coding standards
  - C) Software testing
  - D) Process improvement and maturity assessment
- answer: D
- reasoning: CMMI is a framework for assessing and improving an organization's software development processes, defining maturity levels from 1 (Initial) to 5 (Optimizing). It guides process improvement, not coding or testing directly.
- tip: CMMI = process improvement framework, 5 maturity levels (Initial → Managed → Defined → Quantitatively Managed → Optimizing). Higher level = more mature, predictable process.

### Q656
- chapter: 8
- topic: Design patterns
- question: Design patterns in software engineering provide:
- options:
  - A) Reusable solutions to common design problems
  - B) Testing tools
  - C) Error logs
  - D) Source code libraries
- answer: A
- reasoning: Design patterns are general, reusable solutions to recurring design problems (e.g., Singleton, Factory, Observer). They are templates/best practices, not finished code, that improve maintainability and communication.
- tip: Design patterns = reusable design solutions (Singleton, Factory, Observer, Strategy). Categorized as creational, structural, behavioural. Templates, not code.

### Q657
- chapter: 8
- topic: Collaboration diagram
- question: A collaboration (communication) diagram in UML shows:
- options:
  - A) Class structure only
  - B) Attributes only
  - C) Inheritance hierarchy
  - D) Object interactions and the messages between them
- answer: D
- reasoning: A collaboration/communication diagram shows how objects interact by the messages they exchange, emphasizing the relationships (links) between objects. It conveys the same information as a sequence diagram but organized around object structure rather than time.
- tip: Collaboration/communication diagram: object interactions + messages (structure-focused). Sequence diagram: same interactions but time-ordered. Both are UML interaction diagrams.

### Q658
- chapter: 8
- topic: UML association
- question: In a UML class diagram, an association represents:
- options:
  - A) A relationship (link) between classes
  - B) An attribute
  - C) A method
  - D) Inheritance
- answer: A
- reasoning: An association is a structural relationship indicating that objects of one class are connected to objects of another (e.g., a Student "enrolls in" a Course). Inheritance is shown by generalization, not association.
- tip: UML relationships: association (general link), aggregation (has-a, hollow diamond), composition (strong has-a, filled diamond), generalization (is-a, inheritance, hollow triangle).

### Q659
- chapter: 9
- topic: Bidirectional search
- question: Bidirectional search works by searching from:
- options:
  - A) The goal only
  - B) The middle outward
  - C) Both the start and the goal simultaneously (meeting in the middle)
  - D) The start only
- answer: C
- reasoning: Bidirectional search runs two simultaneous searches — forward from the start and backward from the goal — stopping when they meet. This can roughly halve the search depth, reducing complexity from O(b^d) to O(b^(d/2)).
- tip: Bidirectional search: search from start AND goal, meet in middle. Cuts effective depth (b^(d/2) each side). Needs a known goal and reversible actions.

### Q660
- chapter: 9
- topic: Hill climbing
- question: Hill climbing is a type of:
- options:
  - A) Complete search
  - B) Optimal search
  - C) Exhaustive search
  - D) Local search
- answer: D
- reasoning: Hill climbing is a local search that always moves toward a better neighbouring state. It is neither complete nor optimal — it can get stuck at local maxima, plateaus or ridges, without exploring the whole space.
- tip: Hill climbing = local search (greedy, moves to better neighbour). Gets stuck at local maxima/plateaus. Not complete or optimal. Simulated annealing escapes local maxima.

### Q661
- chapter: 9
- topic: Simulated annealing
- question: Simulated annealing is designed to avoid getting stuck in:
- options:
  - A) The start state
  - B) The goal state
  - C) Local maxima
  - D) The heuristic
- answer: C
- reasoning: Simulated annealing improves on hill climbing by occasionally accepting worse moves (with a probability that decreases over time, like cooling metal), allowing it to escape local maxima and approach the global optimum.
- tip: Simulated annealing: accepts some worse moves early (high "temperature") to escape local maxima, then settles. Inspired by metallurgical annealing. Probabilistic local search.

### Q662
- chapter: 9
- topic: Minimax
- question: The minimax algorithm is mainly used in:
- options:
  - A) Supervised learning
  - B) Two-player game playing
  - C) Planning
  - D) Constraint satisfaction
- answer: B
- reasoning: Minimax is used for adversarial two-player, zero-sum games (chess, tic-tac-toe). One player maximizes the score while the opponent minimizes it; the algorithm picks the move with the best guaranteed outcome.
- tip: Minimax = adversarial 2-player zero-sum games (MAX vs MIN). Alpha-beta pruning speeds it up by skipping branches that can't affect the result.

### Q663
- chapter: 9
- topic: Alpha-beta pruning
- question: Alpha-beta pruning improves minimax by reducing:
- options:
  - A) The number of nodes evaluated (speed)
  - B) Accuracy
  - C) The branching factor permanently
  - D) Memory only
- answer: A
- reasoning: Alpha-beta pruning eliminates branches that cannot influence the final minimax decision, reducing the number of nodes evaluated and thus the search time — without changing the result. With good move ordering it can roughly halve the effective depth cost.
- tip: Alpha-beta pruning: skips branches that won't affect the minimax value (faster, same answer). Best case reduces nodes from O(b^d) toward O(b^(d/2)). Move ordering matters.

### Q664
- chapter: 9
- topic: Tautology
- question: In propositional logic, a tautology is a statement that is:
- options:
  - A) Sometimes true
  - B) Always true (for all truth assignments)
  - C) Invalid
  - D) Always false
- answer: B
- reasoning: A tautology evaluates to true under every possible assignment of truth values to its variables (e.g., P ∨ ¬P). A contradiction is always false; a contingency is sometimes true.
- tip: Tautology = always true (P ∨ ¬P). Contradiction = always false (P ∧ ¬P). Contingency = depends on values. Checked with truth tables.

### Q665
- chapter: 9
- topic: Resolution
- question: In AI logic, the resolution technique is used for:
- options:
  - A) Planning
  - B) Searching
  - C) Inference (proving theorems)
  - D) Learning
- answer: C
- reasoning: Resolution is an inference rule used to derive conclusions and prove theorems in propositional and predicate logic, typically by refutation (assume the negation and derive a contradiction). It works on clauses in conjunctive normal form.
- tip: Resolution = inference rule for theorem proving (proof by refutation). Works on CNF clauses. Foundation of logic programming (Prolog).

### Q666
- chapter: 9
- topic: Quantifiers
- question: The universal quantifier in predicate logic is represented by:
- options:
  - A) ∃
  - B) ¬
  - C) →
  - D) ∀
- answer: D
- reasoning: The universal quantifier ∀ means "for all" (the statement holds for every element). ∃ is the existential quantifier ("there exists"). Predicate logic extends propositional logic by adding these quantifiers and variables.
- tip: ∀ = "for all" (universal). ∃ = "there exists" (existential). Predicate logic = propositional logic + quantifiers + predicates over variables.

### Q667
- chapter: 9
- topic: Unification
- question: In AI logic and inference, unification is the process of:
- options:
  - A) Matching logical expressions by finding variable substitutions that make them identical
  - B) Compiling code
  - C) Learning from data
  - D) Searching a tree
- answer: A
- reasoning: Unification finds a substitution for variables that makes two logical expressions identical (e.g., unifying P(x) with P(a) by x=a). It is central to resolution-based theorem proving and logic programming.
- tip: Unification = find variable substitutions making two expressions match (P(x) & P(a) → x=a). Core to resolution and Prolog. The result is the "most general unifier" (MGU).

### Q668
- chapter: 9
- topic: Bayesian networks
- question: A Bayesian network represents:
- options:
  - A) Logical relations only
  - B) Frames
  - C) Probabilistic relationships among variables
  - D) Trees only
- answer: C
- reasoning: A Bayesian network is a directed acyclic graph where nodes are random variables and edges encode conditional probabilistic dependencies. It supports probabilistic reasoning and inference under uncertainty.
- tip: Bayesian network = DAG of variables + conditional probability tables (probabilistic reasoning under uncertainty). Built on Bayes' rule. Nodes = variables, edges = dependencies.

### Q669
- chapter: 9
- topic: Declarative vs procedural knowledge
- question: Declarative knowledge represents:
- options:
  - A) How to do something (steps)
  - B) Control flow
  - C) What is known (facts and relationships)
  - D) Compilation rules
- answer: C
- reasoning: Declarative knowledge is "knowing what" — facts, objects and relationships (e.g., "Paris is the capital of France"). Procedural knowledge is "knowing how" — the steps to perform a task.
- tip: Declarative = "what" (facts, relationships). Procedural = "how" (step-by-step procedures). Semantic networks/logic store declarative; algorithms encode procedural.

### Q670
- chapter: 9
- topic: Reinforcement learning
- question: Reinforcement learning learns through:
- options:
  - A) Fixed rules
  - B) Pre-solved examples
  - C) Labelled data
  - D) Rewards and penalties (feedback from actions)
- answer: D
- reasoning: In reinforcement learning, an agent learns by interacting with an environment and receiving rewards or penalties for its actions, gradually learning a policy that maximizes cumulative reward. No labelled dataset is needed.
- tip: Reinforcement learning: agent learns from rewards/penalties via trial and error (policy maximizing reward). Supervised: labelled data. Unsupervised: finds patterns. RL powers game AI and robotics.

### Q671
- chapter: 9
- topic: NLP pipeline
- question: A typical NLP processing pipeline includes the stages, in order:
- options:
  - A) Lexical → Syntactic → Semantic → Pragmatic
  - B) Syntactic → Lexical → Pragmatic → Semantic
  - C) Semantic → Lexical → Syntactic → Pragmatic
  - D) Pragmatic → Semantic → Syntactic → Lexical
- answer: A
- reasoning: NLP processes language in increasing levels of abstraction: lexical (words/tokens), then syntactic (grammar/parsing), then semantic (meaning), then pragmatic (context/intent). Each stage builds on the previous.
- tip: NLP levels (low→high): lexical (tokens) → syntactic (grammar) → semantic (meaning) → pragmatic (context/intent). Phonetics is below lexical for speech.

### Q672
- chapter: 9
- topic: Machine learning types
- question: Unsupervised learning primarily finds:
- options:
  - A) Labels
  - B) Errors only
  - C) Hidden patterns or groupings in unlabelled data
  - D) Rewards
- answer: C
- reasoning: Unsupervised learning works on unlabelled data to discover hidden structure — clusters, associations or reduced dimensions (e.g., K-means, PCA). There are no target labels to predict.
- tip: Unsupervised = patterns/structure in unlabelled data (clustering, dimensionality reduction). Supervised = predict labels from labelled data. RL = learn from rewards.

### Q673
- chapter: 9
- topic: Genetic algorithm
- question: A genetic algorithm is inspired by:
- options:
  - A) Biological evolution (natural selection)
  - B) Pure mathematics
  - C) Physics
  - D) Chemistry
- answer: A
- reasoning: Genetic algorithms mimic biological evolution — using selection, crossover and mutation on a population of candidate solutions (chromosomes) to evolve better solutions over generations. They are a form of optimization/search.
- tip: Genetic algorithm: inspired by evolution (selection, crossover, mutation on chromosomes). An optimization/search method. Fitness function ranks candidate solutions.

### Q674
- chapter: 9
- topic: Fitness function
- question: In a genetic algorithm, the fitness function evaluates:
- options:
  - A) The mutation rate
  - B) The quality of a chromosome (candidate solution)
  - C) The population size
  - D) The selection method
- answer: B
- reasoning: The fitness function measures how good a chromosome (candidate solution) is at solving the problem. Higher-fitness individuals are more likely to be selected to reproduce, driving the population toward better solutions.
- tip: Fitness function = scores a candidate solution's quality. Drives selection (survival of the fittest). Designing a good fitness function is key to GA success.

### Q675
- chapter: 9
- topic: Activation function
- question: In a neural network, the activation function introduces:
- options:
  - A) Noise
  - B) Linearity
  - C) Non-linearity
  - D) Memory
- answer: C
- reasoning: The activation function (sigmoid, ReLU, tanh) introduces non-linearity, enabling neural networks to learn complex non-linear patterns. Without it, stacked layers would collapse into a single linear transformation.
- tip: Activation function = non-linearity (ReLU, sigmoid, tanh). Lets networks model complex functions. Without it, deep layers = one linear layer.

### Q676
- chapter: 9
- topic: Perceptron limitations
- question: A single-layer perceptron can solve only:
- options:
  - A) Non-linear problems
  - B) Linearly separable problems
  - C) All problems
  - D) NP-hard problems
- answer: B
- reasoning: A single-layer perceptron can only classify linearly separable data (it draws one straight decision boundary). It famously cannot solve XOR. Multi-layer networks with non-linear activations overcome this.
- tip: Single-layer perceptron: only linearly separable problems (fails on XOR). Multi-layer perceptron (MLP) with hidden layers solves non-linear problems.

### Q677
- chapter: 9
- topic: McCulloch-Pitts neuron
- question: The McCulloch-Pitts neuron is a:
- options:
  - A) Biological neuron
  - B) Hardware device
  - C) Processor
  - D) Mathematical model of a neuron
- answer: D
- reasoning: The McCulloch-Pitts neuron (1943) is the first mathematical/computational model of a biological neuron — it sums weighted binary inputs and fires (outputs 1) if the sum exceeds a threshold. It laid the foundation for artificial neural networks.
- tip: McCulloch-Pitts neuron = first mathematical neuron model (1943), threshold logic on binary inputs. Foundation of ANNs. Backpropagation later enabled training multi-layer nets.

### Q678
- chapter: 9
- topic: Backpropagation
- question: Backpropagation in neural networks is used for:
- options:
  - A) Testing
  - B) Classification only
  - C) Forward learning only
  - D) Adjusting weights to reduce error
- answer: D
- reasoning: Backpropagation computes the gradient of the error with respect to each weight (propagating the error backward through the layers) and adjusts the weights to minimize the loss, typically via gradient descent. It is the core training algorithm for neural networks.
- tip: Backpropagation = train neural nets by propagating error backward and adjusting weights (gradient descent). Forward pass computes output; backward pass updates weights.

### Q679
- chapter: 10
- topic: Cash flow series
- question: When a cash flow increases or decreases by a constant amount each period, it is called a:
- options:
  - A) Uniform cash flow
  - B) Geometric gradient series
  - C) Uniform gradient series (arithmetic gradient)
  - D) Single cash flow
- answer: C
- reasoning: A uniform (arithmetic) gradient series changes by a constant amount each period (e.g., +500 every year). A geometric gradient changes by a constant percentage, and a uniform series stays the same each period.
- tip: Arithmetic/uniform gradient: constant amount change per period. Geometric gradient: constant percentage change. Uniform/annuity: equal payments. Each has its own interest factor.

### Q680
- chapter: 10
- topic: Project scheduling charts
- question: The first/simplest chart used in project management for scheduling is the:
- options:
  - A) Linked bar chart
  - B) PERT chart
  - C) Bar chart (Gantt chart)
  - D) Milestone chart
- answer: C
- reasoning: The bar chart (Gantt chart) is the earliest and simplest project scheduling tool — it shows activities as horizontal bars against a time axis. PERT/CPM networks came later to handle dependencies and uncertainty.
- tip: Bar/Gantt chart = simplest, earliest scheduling tool (activities vs time). Milestone chart adds key events. PERT/CPM networks add dependencies. Gantt is best for small projects.

### Q681
- chapter: 10
- topic: Capitalized value
- question: A property fetches Rs 9,000 net annually. At an interest rate of 10% per annum, its capitalized value is:
- options:
  - A) Rs 1,90,000
  - B) Rs 9,000
  - C) Rs 1,12,500
  - D) Rs 90,000
- answer: D
- reasoning: Capitalized value of a perpetual annual income = annual income / interest rate = 9,000 / 0.10 = Rs 90,000. This is the present worth of a perpetual uniform income stream.
- tip: Capitalized value = annual income / interest rate (perpetuity formula). Rs 9,000 / 0.10 = Rs 90,000. Represents present worth of perpetual income.

### Q682
- chapter: 10
- topic: Bidding procedures
- question: When bids are evaluated on technical and financial grounds with price considered only after technical evaluation, the procedure used is:
- options:
  - A) Single-stage two-envelope procedure
  - B) Single-stage one-envelope procedure
  - C) Two-stage bidding procedure
  - D) Direct procurement
- answer: A
- reasoning: In the single-stage two-envelope procedure, bidders submit technical and financial proposals in separate envelopes; the financial envelope is opened only for bids that pass the technical evaluation. This separates technical merit from price.
- tip: Two-envelope bidding: technical and financial proposals separate; financial opened only if technically qualified. Ensures price doesn't bias technical evaluation.

### Q683
- chapter: 10
- topic: Contract law
- question: Which statement about contracts and agreements is correct?
- options:
  - A) All contracts are agreements, and all agreements are contracts
  - B) Neither are related
  - C) All contracts are agreements, but all agreements are not contracts
  - D) All agreements are contracts, but all contracts are not agreements
- answer: C
- reasoning: Every contract is an agreement, but only agreements that are legally enforceable (with offer, acceptance, consideration, free consent, lawful object) become contracts. So all contracts are agreements, but not all agreements are contracts.
- tip: All contracts are agreements; not all agreements are contracts (only legally enforceable ones). A contract = agreement + enforceability (consideration, free consent, lawful object, capacity).

### Q684
- chapter: 10
- topic: Engineering drawing projection
- question: A regular cone rests on its base on the V.P., and a section plane parallel to the H.P. cuts it; the section obtained is a:
- options:
  - A) Hyperbola
  - B) Triangle
  - C) Circle
  - D) Ellipse
- answer: C
- reasoning: When a cone is cut by a plane parallel to its base, the resulting section is a circle. Other conic sections: parallel to a generator → parabola; inclined cutting both sides → ellipse; parallel to the axis → hyperbola.
- tip: Cone sections: cut parallel to base → circle; inclined (cutting all generators) → ellipse; parallel to one generator → parabola; parallel to axis → hyperbola.

### Q685
- chapter: 10
- topic: NPV decision criterion
- question: The NPV (Net Present Value) decision criterion to accept all positive-NPV projects holds true when:
- options:
  - A) Capital is constrained
  - B) Projects are mutually exclusive
  - C) Only one project can be chosen
  - D) Projects are independent and the company has sufficient funds
- answer: D
- reasoning: When projects are independent (accepting one doesn't affect another) and funds are unlimited, the firm should accept every project with NPV > 0. With mutually exclusive projects or constrained capital, you instead rank and choose the best.
- tip: NPV rule: accept all NPV > 0 when projects are independent + unlimited funds. Mutually exclusive → pick highest NPV. Capital rationing → rank by profitability index.

### Q686
- chapter: 10
- topic: Risk management
- question: Insuring against the risk of labour for a contractor is an example of:
- options:
  - A) Risk avoidance
  - B) Risk mitigation
  - C) Risk transference
  - D) Risk acceptance
- answer: C
- reasoning: Buying insurance transfers the financial risk to a third party (the insurer) — this is risk transference. Acceptance means bearing the risk; mitigation means reducing it; avoidance means eliminating the risky activity.
- tip: Risk responses: avoid (eliminate), mitigate (reduce), transfer (insurance/outsource), accept (bear it). Insurance = transference.

### Q687
- chapter: 10
- topic: Public-private partnership
- question: A Public-Private Partnership (PPP) is a partnership between:
- options:
  - A) Two government bodies
  - B) The government and a private-sector company
  - C) Two private companies
  - D) Government and NGOs
- answer: B
- reasoning: A PPP is a cooperative arrangement between a government/public body and a private-sector company to finance, build and operate public infrastructure or services, sharing risks and rewards.
- tip: PPP = government + private company (jointly finance/build/operate public projects, share risk). Common for infrastructure (roads, airports). Models: BOT, BOOT, etc.

### Q688
- chapter: 10
- topic: Valuation terms
- question: The price at which an owner sells a property for less than its market value is called the:
- options:
  - A) Market value
  - B) Distress value
  - C) Salvage value
  - D) Book value
- answer: B
- reasoning: Distress value is the price obtained when a property must be sold quickly or under compulsion, typically below market value. Market value is the fair open-market price; book value is cost minus depreciation; salvage value is end-of-life resale value.
- tip: Distress value: forced/quick sale, below market. Market value: fair open-market price. Book value: cost − depreciation. Salvage/scrap value: end-of-life worth.

### Q689
- chapter: 10
- topic: Valuation
- question: The process of determining the present value of a property is called:
- options:
  - A) Depreciation
  - B) Valuation
  - C) Capitalization
  - D) Selling price
- answer: B
- reasoning: Valuation is the process of estimating the present worth of a property or asset, considering factors like income, location, condition and market. Depreciation is the loss of value over time; it is one input to valuation.
- tip: Valuation = determining present worth of a property/asset. Inputs: income, depreciation, market conditions, location. Depreciation reduces value; valuation is the overall estimate.

### Q690
- chapter: 10
- topic: NEC scope (verify)
- question: Which of the following is NOT within the scope/function of the Nepal Engineering Council (NEC)?
- options:
  - A) Recognition of academic institutions
  - B) Accreditation of academic qualification certificates
  - C) Preparing exam questions for other engineering bodies
  - D) Licensing (registration) of engineers
- answer: C
- reasoning: The NEC's functions include registering/licensing engineers, recognizing engineering institutions and accrediting qualifications. Preparing questions for other engineering bodies is not among its statutory functions. (Confirm exact wording against the NEC Act/Regulations 2055, as source phrasing varies.)
- tip: NEC core functions: register/license engineers, accredit programs/institutions, enforce conduct. NOTE: verify the precise scope wording from the NEC Act 2055 — source answer keys vary.

### Q691
- chapter: 10
- topic: Rate of return measures
- question: The minimum rate of return acceptable to an investor is represented by:
- options:
  - A) NPV
  - B) IRR
  - C) ERR
  - D) MARR (Minimum Attractive Rate of Return)
- answer: D
- reasoning: MARR (Minimum Attractive/Acceptable Rate of Return) is the lowest return an investor will accept on a project, used as the hurdle rate. A project is acceptable if its IRR ≥ MARR. ERR is the external rate of return.
- tip: MARR = hurdle rate (minimum acceptable return). Accept if IRR ≥ MARR or NPV > 0 at MARR. ERR (external rate of return) handles multiple-IRR problems.

### Q692
- chapter: 10
- topic: Cost variance
- question: If Planned Value = 7000, Actual Cost = 8000, and Earned Value = 6000, the Cost Variance (CV) is:
- options:
  - A) 2000
  - B) 1000
  - C) −2000
  - D) −1000
- answer: C
- reasoning: Cost Variance = Earned Value − Actual Cost = 6000 − 8000 = −2000. A negative CV means the project is over budget (you spent more than the value of work completed).
- tip: CV = EV − AC (here 6000 − 8000 = −2000, over budget). SV = EV − PV (here 6000 − 7000 = −1000, behind schedule). Negative = bad.

### Q693
- chapter: 10
- topic: Depreciation methods
- question: Depreciation remains constant each year under which method?
- options:
  - A) Declining balance method
  - B) Straight-line method
  - C) Units of production method
  - D) Sum-of-years-digits method
- answer: B
- reasoning: The straight-line method charges the same depreciation amount every year (cost minus salvage, divided by life). Declining balance and sum-of-years-digits are accelerated methods with decreasing yearly amounts.
- tip: Straight-line: equal depreciation each year (constant). Declining balance & sum-of-years-digits: accelerated (more early, less later). Units of production: varies with usage.

### Q694
- chapter: 10
- topic: Intellectual property
- question: Which of the following is NOT an intellectual property right?
- options:
  - A) Patent
  - B) Trademark
  - C) Birthmark
  - D) Copyright
- answer: C
- reasoning: Intellectual property rights protect creations of the mind — trademarks (brand identity), patents (inventions), copyrights (creative works) and trade secrets. A birthmark is a physical skin feature, not IP.
- tip: IP rights: patent (inventions), copyright (creative works), trademark (brands), trade secret, industrial design. "Birthmark" is the odd one out.

### Q695
- chapter: 10
- topic: Contract law
- question: If a contract involves fraudulent practice without the consent of one party, the contract is:
- options:
  - A) Void
  - B) Valid
  - C) Null from the start
  - D) Voidable (at the aggrieved party's option)
- answer: D
- reasoning: A contract obtained by fraud, coercion or misrepresentation is voidable — the wronged party may either enforce it or rescind it. This differs from a void contract, which has no legal effect from the beginning.
- tip: Fraud/coercion/misrepresentation → voidable (aggrieved party chooses). Unlawful object → void from the start. Voidable ≠ void: voidable is valid until rescinded.

### Q696
- chapter: 10
- topic: Benefit-cost ratio
- question: For a project to be selected, the minimum acceptable benefit-cost (B/C) ratio should be:
- options:
  - A) Equal to one
  - B) Less than one
  - C) Zero
  - D) Greater than one
- answer: D
- reasoning: A B/C ratio greater than 1 means the present value of benefits exceeds the present value of costs, justifying the project. B/C = 1 is break-even; less than 1 means costs outweigh benefits (reject).
- tip: B/C > 1 → accept (benefits > costs). B/C = 1 → break-even. B/C < 1 → reject. Equivalent to NPV > 0.

### Q697
- chapter: 10
- topic: Engineering drawing locus
- question: An ant starts at the top rim of a cylindrical pipe and reaches the point directly below after three complete revolutions around the pipe. The path traced, viewed in 3D (developed), is a:
- options:
  - A) Spiral
  - B) Helix
  - C) Straight line
  - D) Circle
- answer: B
- reasoning: A path that advances steadily along the axis of a cylinder while rotating around it is a helix (constant radius, constant pitch). A spiral, by contrast, has a changing radius in a plane. Viewed from directly above, the helix projects as a circle.
- tip: Helix: wraps around a cylinder/cone with constant radius, advancing along the axis (like a spring or screw thread). Spiral: radius changes in a flat plane. Top view of a helix = circle.

### Q698
- chapter: 10
- topic: Society elements
- question: Which of the following is NOT an essential element of a society?
- options:
  - A) Likeness (similarity among members)
  - B) Definite boundary
  - C) Inter-dependency
  - D) Co-operation
- answer: B
- reasoning: Sociologists identify likeness, co-operation, interdependence and interaction as essential elements of a society. A definite geographic boundary is a feature of a state/community, not a defining requirement of society itself.
- tip: Essential elements of society: likeness, interdependence, cooperation, interaction, social relationships. A fixed boundary defines a state, not society.

### Q699
- chapter: 10
- topic: PERT expected time
- question: Using PERT, if pessimistic time = 10 days, optimistic time = 2 days, and most likely time = 3 days, the expected time for the event is:
- options:
  - A) 4 days
  - B) 5 days
  - C) 6 days
  - D) 3 days
- answer: A
- reasoning: PERT expected time = (Optimistic + 4×Most likely + Pessimistic) / 6 = (2 + 4×3 + 10) / 6 = (2 + 12 + 10)/6 = 24/6 = 4 days. This weighted average emphasizes the most likely estimate.
- tip: PERT expected time tE = (O + 4M + P)/6. Here (2 + 12 + 10)/6 = 4. Variance = ((P − O)/6)². Weights the most likely time 4×.

### Q700
- chapter: 10
- topic: Project float
- question: The amount of time an activity's completion can be delayed without affecting the start of succeeding activities is called:
- options:
  - A) Interfering float
  - B) Free float
  - C) Total float
  - D) Duration
- answer: B
- reasoning: Free float is the delay possible in an activity without delaying the early start of any following activity. Total float is the delay possible without delaying overall project completion. Critical-path activities have zero total float.
- tip: Free float: delay without affecting next activity's early start. Total float: delay without delaying project end. Critical path activities have zero total float.

### Q701
- chapter: 10
- topic: Project characteristics
- question: Which of the following is NOT a characteristic of a project?
- options:
  - A) Unique
  - B) Repetitive
  - C) Temporary
  - D) Has constraints
- answer: B
- reasoning: A project is by definition unique (a one-time endeavour), temporary (defined start and end) and bounded by constraints (scope, time, cost). "Repetitive" describes routine operations, which are the opposite of a project.
- tip: Project traits: unique, temporary (start/end), progressive elaboration, constrained (scope-time-cost triangle). Repetitive/ongoing = operations, not a project.

### Q702
- chapter: 10
- topic: Sinking fund
- question: In a project, when equal periodic investments are made to accumulate a future value, it is called a:
- options:
  - A) Sinking fund
  - B) Capital recovery
  - C) Future investment
  - D) Present worth
- answer: A
- reasoning: A sinking fund is a series of equal periodic deposits made to accumulate a target future amount (e.g., to replace an asset). Capital recovery is the reverse — recovering a present investment as equal future payments.
- tip: Sinking fund: equal deposits → future sum (saving up). Capital recovery: present amount → equal future payments (loan repayment). They are inverse factors.

### Q703
- chapter: 10
- topic: Engineering drawing
- question: A hidden line in engineering drawing is used to:
- options:
  - A) Show the cutting plane
  - B) Show dimensions
  - C) Show a centerline
  - D) Represent features not visible in a particular view but needed to define the part
- answer: D
- reasoning: Hidden lines (short dashes) represent edges and features that exist but are hidden from view in that projection, so the part is fully defined. Centerlines, cutting-plane lines and dimension lines each have their own distinct line style.
- tip: Hidden line = dashed, shows non-visible edges. Centerline = long-short dashes. Cutting-plane line = thick chain. Each line type has a standard meaning in drawing.

### Q704
- chapter: 10
- topic: SPI and CPI
- question: For a project to be considered performing well (on/under budget and on/ahead of schedule), the SPI and CPI values should be:
- options:
  - A) Equal to 0
  - B) Greater than or equal to 1
  - C) Negative
  - D) Less than 1
- answer: B
- reasoning: SPI (EV/PV) ≥ 1 means on or ahead of schedule; CPI (EV/AC) ≥ 1 means on or under budget. Values below 1 indicate the project is behind schedule or over budget.
- tip: SPI = EV/PV (schedule), CPI = EV/AC (cost). ≥ 1 is good (on/ahead, on/under). < 1 is bad (behind/over). Both ≥ 1 = healthy project.

### Q705
- chapter: 10
- topic: NEC member tenure (verify)
- question: According to the Nepal Engineering Council Act, the tenure of an NEC member is:
- options:
  - A) 2 years
  - B) 4 years
  - C) 5 years
  - D) 3 years
- answer: B
- reasoning: NEC member tenure is commonly cited as 4 years in NEC Act materials, but published sources and answer keys differ. Treat this as a fact to confirm directly from the NEC Act 2055 rather than relying on a coaching-book key.
- tip: VERIFY from the NEC Act 2055 — member tenure, council composition, and term lengths are exactly the kind of numbers where source keys disagree. Don't trust a single book's answer.

### Q706
- chapter: 10
- topic: Copyright scope
- question: Copyright protection does NOT typically extend to:
- options:
  - A) Dramatic works
  - B) Ideas or facts themselves (only their expression)
  - C) Photographic works
  - D) Literary works
- answer: B
- reasoning: Copyright protects the original expression of an idea (writings, drama, photographs, music), not the underlying idea, fact or concept itself. Anyone may use the idea; they just cannot copy the specific expression.
- tip: Copyright protects expression, not ideas/facts (the "idea-expression dichotomy"). Covers literary, dramatic, musical, artistic, photographic works. Patents protect inventions/ideas instead.

### Q707
- chapter: 10
- topic: Reducing scale
- question: Which of the following drawing scales is a reducing scale?
- options:
  - A) 1:1
  - B) 10:1
  - C) 2:1
  - D) 1:5
- answer: D
- reasoning: In a reducing scale the drawing is smaller than the actual object — written as 1:n (e.g., 1:5 means the drawing is one-fifth of actual size). Enlarging scales are n:1 (e.g., 10:1); full size is 1:1.
- tip: Reducing scale: 1:n (drawing smaller, e.g. 1:5, maps). Enlarging scale: n:1 (drawing larger, e.g. 10:1, tiny parts). Full size: 1:1.

### Q708
- chapter: 10
- topic: Liquidated damages
- question: Liquidated damages in a construction contract refer to:
- options:
  - A) Damage to walls and plaster from water
  - B) A pre-agreed penalty for delaying work beyond the agreed completion date
  - C) Penalty cost for substandard quality of work
  - D) Cost of dampness repair
- answer: B
- reasoning: Liquidated damages are a pre-agreed sum specified in the contract, payable by the contractor for failing to complete the work by the agreed date. They are a genuine pre-estimate of the loss from delay, not a penalty for poor quality.
- tip: Liquidated damages = pre-agreed compensation for delay (per day/week late). Stated in the contract upfront. Different from penalties for defective work.

### Q709
- chapter: 10
- topic: Dimensioning symbols
- question: In engineering dimensioning, the symbol "R" represents:
- options:
  - A) Runoff coefficient
  - B) Radius
  - C) Roughness
  - D) Diameter
- answer: B
- reasoning: In technical drawing, "R" before a value denotes a radius (e.g., R10 = radius of 10 units), while "Ø" denotes a diameter. These standard symbols communicate dimensions concisely.
- tip: Dimensioning: R = radius, Ø = diameter, □ = square, × = depth/by. R10 means a 10-unit radius arc.

### Q710
- chapter: 10
- topic: Obsolescence depreciation
- question: Obsolescence of an asset due to technological change is which category of depreciation?
- options:
  - A) Distress loss
  - B) Liquidity loss
  - C) Functional depreciation (degradation)
  - D) Physical depreciation
- answer: C
- reasoning: Obsolescence — an asset losing value because newer technology makes it outdated even if physically sound — is functional (or economic) depreciation. Physical depreciation is wear and tear from use and age.
- tip: Functional/economic depreciation: obsolescence, outdated technology (still works, but superseded). Physical depreciation: wear and tear, age. Both reduce asset value.

### Q711
- chapter: 10
- topic: Bid security
- question: The money deposited by a bidder to guarantee the seriousness of their bid is called:
- options:
  - A) Mobilization advance
  - B) Bid bond / bid security (earnest money)
  - C) Performance security
  - D) Retention money
- answer: B
- reasoning: Bid security (bid bond / earnest money) is deposited with the bid to ensure the bidder honours their offer and signs the contract if selected; it is forfeited if they withdraw. Performance security is deposited later by the winner to guarantee proper execution.
- tip: Bid security/bond (earnest money): with the bid, ensures commitment. Performance security: from the winner, guarantees execution. Retention: withheld from payments for defects.

### Q712
- chapter: 10
- topic: EPC contract
- question: In project contracting, "EPC" stands for:
- options:
  - A) Engineering, Procurement and Construction
  - B) Estimation, Planning and Control
  - C) Evaluation, Procurement and Costing
  - D) Engineering, Planning and Commissioning
- answer: A
- reasoning: EPC (Engineering, Procurement and Construction) is a turnkey contract where a single contractor handles the design (engineering), buys the materials (procurement) and builds the project (construction), delivering it ready to operate.
- tip: EPC = Engineering, Procurement, Construction (turnkey: one contractor does design + supply + build). Common for power plants and infrastructure.

### Q713
- chapter: 10
- topic: General engineer qualification (verify)
- question: The minimum qualification required to register as a General Engineer with the NEC is:
- options:
  - A) Master's degree
  - B) Diploma in engineering with 3 years' experience
  - C) Any of the above paths
  - D) Bachelor in Engineering
- answer: D
- reasoning: A Bachelor's degree in engineering from a recognized program is the standard minimum to register as a professional/general engineer. However, NEC defines several registration categories (General, Professional Engineer, etc.) with specific criteria — confirm the exact category requirements from current NEC rules.
- tip: VERIFY registration categories from current NEC rules — General Engineer vs Professional Engineer (PEng) have different criteria, and the exact wording matters. Bachelor's is the baseline.

### Q714
- chapter: 10
- topic: CPM orientation
- question: The Critical Path Method (CPM) is:
- options:
  - A) Activity-oriented
  - B) Resource-only
  - C) Probabilistic
  - D) Event-oriented
- answer: A
- reasoning: CPM is activity-oriented (activity-on-node or activity-on-arrow), focusing on deterministic activity durations and their dependencies. PERT, by contrast, is event-oriented and probabilistic (uses three time estimates).
- tip: CPM: activity-oriented, deterministic (one time estimate), cost-focused. PERT: event-oriented, probabilistic (three estimates), time-focused. Both find the critical path.

### Q715
- chapter: 10
- topic: Critical path
- question: The critical path in a project network is:
- options:
  - A) The path with the most activities
  - B) A mixture of all paths
  - C) The longest path (which determines minimum project duration)
  - D) The path from start to end node with the shortest duration
- answer: C
- reasoning: The critical path is the longest-duration path through the network; its length sets the minimum time to complete the project. Activities on it have zero float — any delay delays the whole project.
- tip: Critical path = longest path = minimum project duration. Zero float on critical activities. Delaying any critical activity delays the project.

### Q716
- chapter: 10
- topic: A0 paper size
- question: The area of A0 size drawing paper is:
- options:
  - A) 0.75 m²
  - B) 0.25 m²
  - C) 1 m²
  - D) 0.5 m²
- answer: C
- reasoning: A0 paper is defined to have an area of exactly 1 square metre, with sides in the ratio 1:√2. Each subsequent size (A1, A2...) halves the area, so A1 = 0.5 m², A2 = 0.25 m², and so on.
- tip: A0 = 1 m² area, sides ratio 1:√2. Each step down halves the area (A1 = 0.5, A2 = 0.25 m²). The √2 ratio keeps proportions when halved.

### Q717
- chapter: 10
- topic: Pencil grades
- question: Initial construction and layout lines in engineering drawing are drawn using which pencil grade?
- options:
  - A) 4H
  - B) HB (soft)
  - C) 2H
  - D) 3H (hard)
- answer: D
- reasoning: Hard pencils (around 3H) produce light, thin lines ideal for faint construction/layout lines that guide the final drawing. Softer pencils (HB, B) are used for darker, final/visible lines and lettering.
- tip: Hard pencils (2H-4H): light construction lines. Medium (H, HB): final/object lines, lettering. Soft (B, 2B): shading, sketching. "H" = hard/light, "B" = black/soft.

### Q718
- chapter: 10
- topic: Single payment factor
- question: The factor (1 + i)^(−n) is the:
- options:
  - A) Single payment present worth (discount) factor
  - B) Sinking fund factor
  - C) Capital recovery factor
  - D) Single payment compound amount factor
- answer: A
- reasoning: (1 + i)^(−n) = 1/(1+i)^n is the single-payment present-worth factor, which discounts a single future amount back to its present value. Its inverse, (1+i)^n, is the compound-amount factor (future value of a present sum).
- tip: (1+i)^(−n) = present worth factor (future → present, discounting). (1+i)^n = compound amount factor (present → future). They are inverses.

### Q719
- chapter: 10
- topic: Debenture
- question: A debenture is:
- options:
  - A) A long-term loan instrument (often unsecured, no collateral)
  - B) A short-term loan
  - C) A type of share ownership
  - D) A government grant
- answer: A
- reasoning: A debenture is a long-term debt instrument that a company issues to borrow money, typically without specific collateral (backed by the issuer's creditworthiness). Holders are creditors, not owners, and receive fixed interest.
- tip: Debenture = long-term loan to a company (creditor, fixed interest), often unsecured. Differs from shares (ownership). Bondholders/debenture holders are paid before shareholders.

### Q720
- chapter: 10
- topic: Third-angle projection
- question: In third-angle projection, the object is imagined to be placed:
- options:
  - A) Above H.P., behind V.P.
  - B) Below H.P., behind V.P.
  - C) Above H.P., in front of V.P.
  - D) Below H.P., in front of V.P.
- answer: C
- reasoning: In third-angle projection the object is in the third quadrant (above the horizontal plane considered, with the plane of projection between the observer and the object), so views are placed on the same side as seen. It is the standard in the US/Canada; first-angle is used in Europe/India.
- tip: Third-angle: plane between observer and object (views as seen, US standard). First-angle: object between observer and plane (Europe/India). Symbols differ on the title block.

### Q721
- chapter: 10
- topic: First NEC chairman (verify)
- question: The first Chairman of the Nepal Engineering Council was:
- options:
  - A) Er. Padam Bahadur Shahi
  - B) Er. Ram Babu Sharma
  - C) Er. Shiva Mangal Giri
  - D) Er. Ajaya Kumar Jha
- answer: B
- reasoning: Coaching materials commonly cite a specific name for the first NEC chairman, but this is a memorization fact that varies between sources and cannot be reliably verified here. Confirm from official NEC records before relying on it.
- tip: VERIFY from official NEC records — names of first office-holders are pure recall and prone to errors in coaching keys. Don't memorize from a single unverified source.

### Q722
- chapter: 10
- topic: Dummy activity
- question: Which of the following is true about a dummy activity in a network diagram?
- options:
  - A) It always lies on the critical path
  - B) It does not consume time or resources (shows dependency only)
  - C) It has its own duration
  - D) It consumes resources
- answer: B
- reasoning: A dummy activity consumes neither time nor resources; it is drawn (as a dashed arrow) only to show a logical dependency between activities or to keep activity identification unique in an activity-on-arrow network.
- tip: Dummy activity: dashed arrow, zero time/resources, shows dependency only. Used in activity-on-arrow diagrams for logic and unique numbering.

### Q723
- chapter: 10
- topic: Book value calculation
- question: If a machine's initial cost is Rs 10,000 and straight-line depreciation is Rs 1,600 per year, its book value at the end of 5 years is:
- options:
  - A) Rs 2,000
  - B) Rs 8,000
  - C) Rs 2,500
  - D) Rs 1,500
- answer: A
- reasoning: Total depreciation over 5 years = 1,600 × 5 = 8,000. Book value = initial cost − accumulated depreciation = 10,000 − 8,000 = Rs 2,000.
- tip: Book value = cost − accumulated depreciation. Here 10,000 − (1,600×5) = 2,000. Straight-line depreciation is constant each year.

### Q724
- chapter: 10
- topic: Prequalification
- question: The assessment done by the implementing agency to check the eligibility of firms before they bid is called:
- options:
  - A) Contract assessment
  - B) Tender assessment
  - C) Post-qualification
  - D) Pre-qualification
- answer: D
- reasoning: Pre-qualification screens prospective bidders' capability (experience, financial standing, resources) before they submit bids, ensuring only qualified firms participate. Post-qualification checks the winning bidder after bids are opened.
- tip: Pre-qualification: screen firms BEFORE bidding (capability check). Post-qualification: verify the lowest bidder AFTER opening bids. Both ensure capable contractors.

### Q725
- chapter: 10
- topic: Letter dimensions
- question: In engineering lettering, the "size" of a letter refers to its:
- options:
  - A) Thickness
  - B) Width
  - C) Height
  - D) Length
- answer: C
- reasoning: The size of a letter in technical drawing is defined by its height (e.g., 3 mm, 5 mm lettering). Width and stroke thickness are then proportioned to the height per drawing standards.
- tip: Lettering "size" = height (e.g. 3.5 mm, 5 mm). Width and line thickness are proportional to height. Standard heights are specified in drawing codes.

### Q726
- chapter: 10
- topic: Orthographic top view
- question: In orthographic projection, the top view of an object lies on the:
- options:
  - A) Horizontal Plane (H.P.)
  - B) Profile Plane
  - C) All planes
  - D) Vertical Plane (V.P.)
- answer: A
- reasoning: The top view (plan) is the projection onto the Horizontal Plane (H.P.), seen by looking down. The front view projects onto the Vertical Plane (V.P.), and the side view onto the Profile Plane.
- tip: Orthographic views: top/plan → H.P. (look down), front/elevation → V.P. (look from front), side → profile plane. Three principal planes, mutually perpendicular.

### Q727
- chapter: 10
- topic: Project resource demand
- question: In which phase of a project are most of the money and manpower required?
- options:
  - A) Initiation phase
  - B) Execution (implementation) phase
  - C) Planning phase
  - D) Closing phase
- answer: B
- reasoning: The execution/implementation phase consumes the most resources — money, manpower and materials — because that is when the actual construction or development work is carried out. Initiation and planning use comparatively little.
- tip: Project phases: initiation → planning → execution (peak resources/cost) → monitoring → closing. Execution is where most money and manpower are spent.

### Q728
- chapter: 10
- topic: SPI formula
- question: The formula for the Schedule Performance Index (SPI) is:
- options:
  - A) ACWP/BCWP
  - B) BCWP/ACWP
  - C) BCWP/BCWS (Earned Value / Planned Value)
  - D) ACWP/BCWS
- answer: C
- reasoning: SPI = BCWP/BCWS = Earned Value / Planned Value. BCWP (Budgeted Cost of Work Performed) is earned value; BCWS (Budgeted Cost of Work Scheduled) is planned value. SPI ≥ 1 means on or ahead of schedule.
- tip: SPI = EV/PV = BCWP/BCWS (schedule). CPI = EV/AC = BCWP/ACWP (cost). BCWP = earned, BCWS = planned, ACWP = actual.

### Q729
- chapter: 10
- topic: Set square angles
- question: Which angle CANNOT be drawn directly using a standard pair of set squares?
- options:
  - A) 60 degrees
  - B) 30 degrees
  - C) 20 degrees
  - D) 15 degrees
- answer: C
- reasoning: Standard set squares (45°-45°-90° and 30°-60°-90°) can produce angles in multiples of 15° (15, 30, 45, 60, 75, 90, etc.) by combining them. 20° is not a multiple of 15°, so it cannot be drawn directly with set squares.
- tip: Set squares give multiples of 15° (15, 30, 45, 60, 75, 90, 105, 120...). Any non-multiple of 15° (like 20°, 50°) needs a protractor.

### Q730
- chapter: 10
- topic: Effective interest rate
- question: The formula for the effective annual interest rate (with nominal rate i and n compounding periods) is:
- options:
  - A) (1 + i/n)^n − 2
  - B) (2 + i/n)^i − 1
  - C) (1 + i/n)^n − 1
  - D) (1 + i/n)^i − 1
- answer: C
- reasoning: The effective annual rate = (1 + i/n)^n − 1, where i is the nominal annual rate and n is the number of compounding periods per year. More frequent compounding gives a higher effective rate than the nominal rate.
- tip: Effective rate = (1 + i/n)^n − 1. More compounding periods → higher effective rate. Continuous compounding limit = e^i − 1.

### Q731
- chapter: 10
- topic: Discounting
- question: Finding the present (future-to-present) value of a future sum is called:
- options:
  - A) Discounting
  - B) Annuity
  - C) Compounding
  - D) Dividing
- answer: A
- reasoning: Discounting converts a future amount into its equivalent present value using a discount rate (PV = FV/(1+i)^n). Compounding is the reverse — growing a present sum into a future value.
- tip: Discounting: future → present (PV = FV/(1+i)^n). Compounding: present → future (FV = PV(1+i)^n). Discount rate reflects the time value of money.

### Q732
- chapter: 10
- topic: Projection quadrants
- question: A point P that is above the Horizontal Plane (H.P.) and in front of the Vertical Plane (V.P.) lies in the:
- options:
  - A) Third quadrant
  - B) First quadrant
  - C) Second quadrant
  - D) Fourth quadrant
- answer: B
- reasoning: In the standard quadrant system, above H.P. and in front of V.P. defines the first quadrant (used in first-angle projection). Above H.P. and behind V.P. is the second quadrant; below and behind is the third.
- tip: First quadrant: above HP, in front of VP (first-angle projection). Third quadrant: below HP, behind VP (third-angle projection). Quadrants go counterclockwise.

### Q733
- chapter: 10
- topic: Project risk definition
- question: In project management, a risk is best defined as:
- options:
  - A) A past failure
  - B) An uncertain event that, if it occurs, has an effect (positive or negative) on project objectives
  - C) A certain future loss
  - D) An uncertain event that, if it occurs, has only a positive effect
- answer: B
- reasoning: In project management, risk is an uncertain event or condition that, if it occurs, has an effect on at least one project objective. Risks can be negative (threats) or positive (opportunities), though commonly the focus is on threats.
- tip: Risk = uncertain event affecting objectives (threat OR opportunity). Risk management: identify, analyze, respond (avoid/mitigate/transfer/accept), monitor.

### Q734
- chapter: 10
- topic: SPI and CPI interpretation
- question: If SPI < 1 and CPI < 1, then the project is:
- options:
  - A) Ahead of schedule and under budget
  - B) On track
  - C) Ahead of schedule and over budget
  - D) Behind schedule and over budget
- answer: D
- reasoning: SPI < 1 means earned value is less than planned value (behind schedule), and CPI < 1 means earned value is less than actual cost (over budget). Both below 1 is the worst case — late and over budget.
- tip: SPI < 1 = behind schedule; CPI < 1 = over budget. Both < 1 = behind + over (bad). Both ≥ 1 = ahead/on + under/on (good).

### Q735
- chapter: 10
- topic: Private limited company
- question: The maximum number of shareholders in a private limited company (in Nepal) is limited to:
- options:
  - A) 1
  - B) 50
  - C) No limit
  - D) 10
- answer: B
- reasoning: Under Nepal's Companies Act, a private limited company can have a maximum of 50 shareholders. A public limited company, by contrast, has a minimum of 7 shareholders and no upper limit.
- tip: Private limited company: max 50 shareholders (Nepal Companies Act). Public limited: min 7, no maximum. Private companies can't offer shares to the public.

### Q736
- chapter: 10
- topic: Capital budgeting
- question: Which of the following is typically EXCLUDED from capital budgeting decisions?
- options:
  - A) Investment in current assets like inventory
  - B) Development costs for a new product line
  - C) Purchase of new machinery for expansion
  - D) Acquisition of a new factory building
- answer: A
- reasoning: Capital budgeting evaluates long-term investments in fixed assets (machinery, buildings, product development). Investment in current assets like inventory is short-term working-capital management, not capital budgeting.
- tip: Capital budgeting = long-term fixed-asset investments (machinery, buildings, R&D). Current assets (inventory, receivables) = working capital management, excluded.

### Q737
- chapter: 10
- topic: IRR assumption
- question: In the Internal Rate of Return (IRR) method, interim cash flows are assumed to be reinvested at:
- options:
  - A) A different market rate
  - B) Not reinvested at all
  - C) The same rate (the IRR itself)
  - D) Double the rate
- answer: C
- reasoning: The IRR method assumes interim cash flows are reinvested at the IRR itself — an often unrealistic assumption, which is a key criticism of IRR. The Modified IRR (MIRR) corrects this by assuming reinvestment at the cost of capital.
- tip: IRR assumes reinvestment at the IRR (often unrealistic). MIRR fixes this by assuming reinvestment at the cost of capital/MARR. NPV assumes reinvestment at the discount rate.

### Q738
- chapter: 10
- topic: NPV acceptance
- question: The value of NPV for a project to be acceptable is:
- options:
  - A) NPV ≤ 0
  - B) NPV < 0
  - C) NPV > 0
  - D) NPV = 0
- answer: C
- reasoning: A project is financially acceptable when its Net Present Value is greater than zero (NPV > 0), meaning the present value of benefits exceeds the present value of costs. NPV = 0 is break-even; NPV < 0 means reject.
- tip: NPV > 0 → accept (value created). NPV = 0 → break-even (earns exactly the discount rate). NPV < 0 → reject. Equivalent to IRR > MARR.

---

> **STATUS: 737 questions total.**
> Built from 500 originals (50/chapter) + 85 past-paper supplements + 152 new questions mined from the PANA Academy MCQ Practice book (Q586-Q738), de-duplicated against the existing bank and sorted by chapter.
> Per chapter: Ch1=70, Ch2=66, Ch3=57, Ch4=69, Ch5=76, Ch6=62, Ch7=68, Ch8=68, Ch9=80, Ch10=121.
> Integrity verified (every answer maps to an option; no broken blocks). Answer distribution balanced A/B/C/D.
> NOTE: Nepal/NEC law specifics that could not be independently verified (member tenure, first chairman/registrar, exact fines, council composition, amendment dates, registered-engineer counts) are flagged in their tips with "VERIFY" - confirm these from the actual NEC Act 2055 before relying on them.
