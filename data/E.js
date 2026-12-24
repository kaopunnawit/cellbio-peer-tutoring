/* Section E: Chemical Foundation & Enzymes (170869 Chemical foundation 2026.pdf 19 pp. + 170869 Enzyme 2026.pdf 53 pp.) */
CVS.add({
  id: "E",
  short: "Enzymes",
  title: "Chemical Foundation & Enzymes",
  kind: "Lecture",
  blurb: "Water, intermolecular forces, Henderson–Hasselbalch buffers, enzyme classification, coenzymes, Michaelis–Menten kinetics (Km, kcat), reversible inhibition, and physiological control.",
  items: [
    { t: "c", id: "E-C1", title: "Intermolecular Forces, Henderson–Hasselbalch & Biological Buffers", src: "Chem slides p.3–16",
      html: "" },
    { t: "q", id: "E1", src: "AC81", core: true, keep: true,
      q: "Glycine (NH₃⁺-CH₂-COOH) has pKa₁ = 2.34 and pKa₂ = 9.60. In what pH condition will majority of glycine be in the form of NH₃⁺-CH₂-COO⁻?",
      o: ["2.34", "1.17", "5.86", "10.89", "9.60"],
      a: 2,
      ex: "The zwitterion (NH₃⁺-CH₂-COO⁻) predominates between pKa₁ (2.34) and pKa₂ (9.60), peaking near its isoelectric point pI = (2.34 + 9.60)/2 = 5.97 → choice C (5.86)." },
    { t: "q", id: "E2", src: "AC82", core: true, keep: true,
      q: "Glycine (NH₂-CH₂-COOH) has pKa1 = 2.34 = pH and pKa2 = 9.60. At pH = 2.34, which form of Glycine is most abundant?",
      o: [
        "NH₃⁺-CH₂-COOH",
        "NH₃⁺-CH₂-COO⁻",
        "NH₂-CH₂-COO⁻",
        "Same amount of NH₃⁺-CH₂-COOH as NH₃⁺-CH₂-COO⁻",
        "Same amount of NH₂-CH₂-COO⁻ as NH₃⁺-CH₂-COO⁻"
      ],
      a: 3,
      ex: "By Henderson–Hasselbalch, when pH = pKa₁ (2.34), [conjugate base] = [acid], so protonated NH₃⁺-CH₂-COOH and zwitterionic NH₃⁺-CH₂-COO⁻ are present in equal amounts." },
    { t: "q", id: "E3", src: "AC81", core: true, keep: true,
      q: "A patient is diagnosed with a condition characterized by aggregations of β-amyloid fibrils in the brain. The fibrils are formed from β-pleated sheets. What force is used in the stacking of β-pleated sheets?",
      o: [
        "Ionic bond",
        "Covalent bond",
        "Hydrophobic interaction",
        "Hydrogen bond",
        "Dipole-dipole interaction"
      ],
      a: 2,
      ex: "Hydrogen bonds hold strands WITHIN a β-sheet, whereas the stacking of adjacent β-pleated sheets into insoluble amyloid fibrils is driven by hydrophobic interactions between nonpolar faces (PS82 official key: C)." },

    { t: "c", id: "E-C2", title: "Catalysis, Coenzymes vs Prosthetic Groups & EC Classes", src: "Enzyme slides p.4–13",
      html: CVS.fig("e-acten", "Reaction coordinate showing kinetic barrier lowering with unchanged free energy", "enz", 5) },
    { t: "q", id: "E4", src: "AC81", core: true, keep: true,
      q: "What is the role of vitamin B1 in the catalytic activity of the enzyme?",
      o: ["Proenzyme", "Coenzyme", "Prosthetic group", "Apoenzyme", "Isozyme"],
      a: 1,
      ex: "Organic vitamin-derived cofactors (like thiamine pyrophosphate from vitamin B1) are coenzymes that activate an inactive apoenzyme into a functional holoenzyme (Enzyme slides p.10–11). Prosthetic groups are tightly/covalently bound (e.g., heme)." },
    { t: "q", id: "E5", src: "AC77 · AC78 · AC82", core: false, keep: true,
      q: "The inactive protein part of an enzyme that needs a non-protein helper molecule to start catalyzing chemical reactions is called ?",
      o: [
        "Apoenzyme",
        "Proenzyme",
        "Holoenzyme",
        "Isozyme",
        "Prosthetic group"
      ],
      a: 0,
      ex: "Apoenzyme (inactive protein alone) + cofactor/coenzyme → Holoenzyme (active). Proenzyme/zymogen is an inactive precursor requiring proteolytic cleavage; a prosthetic group is the tightly bound helper itself. AC77 and AC78 framed it as an enzyme that needs tightly bound biotin to carboxylate pyruvate to oxaloacetate (the recall names it “pyruvate dehydrogenase”; biotin → carboxylation, Enzyme slide p.11): without biotin it is the apoenzyme." },
    { t: "q", id: "E6", src: "AC77 · AC81", core: true, keep: true,
      q: "From the given reaction, what type of enzyme is arginase?",
      fig: CVS.fig("e-ac81arg", "Arginase reaction from AC81 showing cleavage of arginine with H₂O into urea and ornithine", "ac81", 6),
      o: ["Lyase", "Hydrolase", "Transferase", "Oxidoreductase", "Synthase"],
      a: 1,
      ex: "Arginase uses H₂O to cleave a C–N bond in arginine to yield urea + ornithine — cleavage using water defines a Hydrolase (EC 3, Enzyme slide p.12). AC77 asked the class of Cas9, a bacterial RNA-guided enzyme that cleaves DNA strands: also a hydrolase." },
    { t: "q", id: "E7", src: "AC82", core: false, keep: true,
      q: "From the given reaction, what type of enzyme is being used?",
      fig: CVS.fig("e-ac82glutathione", "Reaction printed with the AC82 question", "ac82", 6),
      o: [
        "Oxidoreductase",
        "Transferase",
        "Hydrolase",
        "Lyases",
        "Isomerase"
      ],
      a: 0,
      ex: "NADPH gives its electrons to oxidized glutathione (GSSG), which is reduced to 2 GSH while NADPH becomes NADP⁺ (glutathione reductase). Enzymes of oxidation–reduction reactions are oxidoreductases (Enzyme slide p.12)." },

    { t: "c", id: "E-C3", title: "Michaelis–Menten Kinetics (Km, kcat) & pH Optimum", src: "Enzyme slides p.14–22, 40",
      html: CVS.fig("e-ph", "Bell-shaped enzyme activity curves and optimum pH table", "enz", 40) },
    { t: "q", id: "E8", src: "AC81", core: true, keep: true,
      q: "An experiment is conducted with different substrate concentrations: [S] = 0.1 mM → Rate = 30 mM/sec; [S] = 5 mM → 1,000; [S] = 10 mM → 1,500; [S] = 1,000 mM → 2,970 mM/sec. Given that the enzyme concentration is 3 mM, what is the turnover number of this enzyme?",
      o: ["100 sec⁻¹", "30 mM", "1,000 sec⁻¹", "3 mM", "50 sec⁻¹"],
      a: 2,
      ex: "At saturating [S] = 1,000 mM, V approaches Vmax ≈ 3,000 mM/sec (since [S] = 10 mM gives 1,500 = Vmax/2, Km = 10 mM and Vmax = 3,000 mM/sec). Turnover number kcat = Vmax / [E]total = 3,000 / 3 = 1,000 sec⁻¹ (or 2,970 / 3 = 990 ≈ 1,000 sec⁻¹)." },
    { t: "q", id: "E9", src: "AC82", core: false, keep: true,
      q: "An experiment is conducted with different substrate concentrations. Given that the enzyme concentration is 5 mM, what is the turnover number of this enzyme?",
      fig: CVS.fig("e-ac82kinetics", "Rate at each substrate concentration, from the AC82 paper (blank cells were not recalled)", "ac82", 5, "tall"),
      o: [
        "6.0 × 10⁻⁴ mM⁻¹ sec⁻¹",
        "5 mM",
        "30 sec⁻¹",
        "10 mM",
        "600 sec⁻¹"
      ],
      a: 4,
      ex: "The rate levels off near 3,000 mM/sec, and [S] = 10 mM gives 1,500 = ½ Vmax, so Vmax = 3,000 mM/sec and Km = 10 mM. Turnover number kcat = Vmax / [E]total = 3,000 / 5 = 600 sec⁻¹. AC81 used the same table with [E] = 3 mM." },

    { t: "c", id: "E-C4", title: "Irreversible & Reversible Enzyme Inhibition", src: "Enzyme slides p.23–35",
      html: CVS.fig("e-inhib", "Binding modes of the four reversible enzyme inhibitor classes", "enz", 26) +
            CVS.fig("e-inhibtbl", "Summary table comparing Vmax, Km, and high-[S] rescue across inhibition types", "enz", 35) },
    { t: "q", id: "E10", src: "Enzyme slides p.26–35", core: true,
      q: "Which reversible inhibitor binds ONLY to the enzyme–substrate (ES) complex, lowering BOTH apparent Vmax and apparent Km?",
      o: [
        "Uncompetitive inhibitor",
        "Competitive inhibitor",
        "Noncompetitive inhibitor",
        "Mixed inhibitor (increasing Km)"
      ],
      a: 0,
      ex: "Uncompetitive inhibitors (e.g., arsenate vs G3P) bind ES only → cannot be overcome by high [S] (Vmax ↓) and pull equilibrium toward ES/ESI (apparent Km ↓). Competitive raises Km with unchanged Vmax; pure noncompetitive lowers Vmax with unchanged Km." },

    { t: "c", id: "E-C5", title: "Physiological Enzyme Regulation (Isozymes, Zymogens & Allostery)", src: "Enzyme slides p.41–52",
      html: "" },
    { t: "tf", id: "E11", src: "Enzyme slides p.42–50", core: false,
      q: "Isozymes catalyze the same reaction with different amino acid sequences/kinetics, whereas zymogens (proenzymes) are inactive precursors activated by irreversible proteolytic cleavage.",
      a: true,
      ex: "True. Examples: hexokinase vs glucokinase (isozymes), trypsinogen → trypsin (zymogen cleavage), plus reversible phosphorylation and allosteric feedback control (e.g., PFK-1)." }
  ]
});
