/* Section B: Cell Membrane, Transport & Case 1 (Part01 32 pp. + Part02 40 pp. + Case 1 1 p.) */
CVS.add({
  id: "B",
  short: "Membrane",
  title: "Cell Membrane, Transport & Case 1",
  kind: "Lecture + Case",
  blurb: "Fluid mosaic model, phospholipid asymmetry (flippase/floppase/scramblase & PS Eat-Me signal), passive vs active transport, intestinal SGLT1/GLUT2, and Case 1 (TTX, cholera, ORS, CFTR).",
  items: [
    { t: "c", id: "B-C1", title: "Fluid Mosaic Model, Lipid Asymmetry & Cholesterol", src: "Membrane Pt.1 p.4–20",
      html: CVS.fig("b-mosaic", "Amphipathic bilayer with embedded integral proteins, glycolipids, and ECM anchors", "mem1", 4) +
            CVS.fig("b-flip", "ATP-dependent inward/outward translocators versus Ca²⁺-dependent bidirectional scrambling", "mem1", 8) +
            CVS.fig("b-eatme", "Outer-leaflet lipid exposure recognized by macrophage Tim4 receptors", "mem1", 9) +
            CVS.fig("b-chol", "Sterol buffering of lipid tail packing at low and high temperatures", "mem1", 17) },
    { t: "q", id: "B1", src: "AC76 · AC81", core: true, keep: true,
      q: "Radiolabeled annexin V is used to detect an apoptotic “Eat Me” signal on the outer leaflet of plasma membrane. What phospholipid is responsible for this phenomenon?",
      o: ["Cholesterol", "Sphingomyelin", "Phosphatidylcholine", "Phosphatidylinositol", "Phosphatidylserine"],
      a: 4,
      ex: "In healthy cells, phosphatidylserine (PS) is restricted to the inner (cytosolic) leaflet by flippase. During apoptosis (or platelet activation), scramblase flips PS to the outer leaflet as an 'Eat Me' signal detected by annexin V or macrophage Tim4 (Membrane Pt.1 p.8–10). AC76 asked which technique shows the distribution of phosphatidylserine in the membrane: fluorescent annexin V." },
    { t: "q", id: "B2", src: "AC82", core: true, keep: true,
      q: "Which membrane transport protein is directly responsible for maintaining phosphatidylserine on the inner leaflet of the plasma membrane?",
      o: [
        "Flippase",
        "Floppase",
        "Scramblase",
        "Ankyrin",
        "Phospholipase C"
      ],
      a: 0,
      ex: "Flippase moves phospholipids (PE, PS) INWARD (outer → inner leaflet, ATP-dependent). Floppase moves PC/SM OUTWARD (ATP-dependent). Scramblase mixes lipids bidirectionally (Ca²⁺-dependent, no ATP; defective in Scott syndrome)." },

    { t: "c", id: "B-C2", title: "Selective Permeability, Channels & Active Transport", src: "Membrane Pt.1 p.26–31 & Pt.2 p.2–12",
      html: CVS.fig("b-modes", "Downhill passive pathways versus ATP-driven uphill transport across the bilayer", "mem2", 2) +
            CVS.fig("b-hk", "Gastric parietal cell ATP-powered acid secretion blocked by PPIs", "mem2", 10) },
    { t: "q", id: "B3", src: "AC81", core: true, keep: true,
      q: "A patient is treated with proton pump inhibitors such as omeprazole. Which type of transport is affected?",
      o: [
        "Facilitated diffusion",
        "Primary active transport (antiport)",
        "Secondary active transport (symport)",
        "Secondary active transport (antiport)",
        "Primary active transport (symport)"
      ],
      a: 1,
      ex: "Omeprazole inhibits the gastric parietal-cell H⁺/K⁺-ATPase, which directly hydrolyzes ATP (primary active transport) to pump H⁺ out and K⁺ in (opposite directions = antiport; Membrane Pt.2 p.8–11)." },

    { t: "c", id: "B-C3", title: "Polarized Intestinal Glucose Absorption & ORS", src: "Membrane Pt.2 p.12–13",
      html: CVS.fig("b-glut2", "Apical Na⁺-coupled uptake paired with basolateral downhill export into blood", "mem2", 13) },
    { t: "q", id: "B4", src: "AC81", core: true, keep: true,
      q: "A 45-year-old man was presented to a clinic with diarrhea after consuming raw fish. He was advised to take oral rehydration salt (ORS) to replace the salts and water that the body had lost. ORS frequently contains an equal molar amount of sodium and glucose. Through which membrane protein is glucose transported from the intestinal epithelial cell to the bloodstream?",
      o: ["SGLT1", "SGLT2", "GLUT2", "Na⁺/K⁺ ATPase", "H⁺/K⁺ ATPase"],
      a: 2,
      ex: "Glucose enters enterocytes across the apical brush border via SGLT1 (secondary active Na⁺-glucose symport) and exits across the basolateral membrane into the bloodstream via GLUT2 (facilitated uniport; Membrane Pt.2 p.13)." },
    { t: "q", id: "B5", src: "AC78 · AC82", core: false, keep: true,
      q: "Which process is used in the transport of glucose through the basolateral membrane down the concentration gradient?",
      fig: CVS.fig("b-ac78glut2", "Figure from the AC78 version, which asked what glucose transport across the boxed transporter is called", "ac7579", 56, "cap"),
      o: [
        "Simple diffusion through cell membrane",
        "Primary active transport via GLUT-2",
        "Facilitated diffusion (uniport) via GLUT-2",
        "Primary active transport via SGLT-2",
        "Receptor-mediated endocytosis"
      ],
      a: 2,
      ex: "Because apical SGLT1 concentrates glucose inside the enterocyte, basolateral exit down its concentration gradient requires no ATP — facilitated diffusion (uniport) via GLUT2. AC78 showed the intestinal glucose-absorption figure and asked what glucose transport across GLUT2 is called: passive, facilitated diffusion (Membrane Pt.2 p.13)." },

    { t: "c", id: "B-C4", title: "Bulk Transport, PCSK9 & Clinical Channelopathies", src: "Membrane Pt.2 p.15–36",
      html: CVS.fig("b-ttx", "Voltage-gated sodium blockade preventing nerve depolarization", "mem2", 30) +
            CVS.fig("b-cholera", "GM1 ganglioside entry elevating cAMP and locking open apical chloride secretion", "mem2", 31) +
            CVS.fig("b-cftr", "Airway chloride channel dysfunction leading to thick dehydrated mucus", "mem2", 33) },
    { t: "q", id: "B6", src: "AC77 · AC81 · Case 1", core: true, keep: true,
      q: "(Case 1 – Tetrodotoxin and Cholera toxin poisoning) A 45-year-old man is presented with tingling and numbness after ingesting grilled pufferfish sticks. A certain toxin present in the fish is responsible for the symptoms. Which type of transport is affected by this toxin?",
      o: [
        "Simple diffusion",
        "Facilitated diffusion",
        "Primary active transport",
        "Secondary active transport",
        "Endocytosis"
      ],
      a: 1,
      ex: "Tetrodotoxin (TTX, from pufferfish or horseshoe crab) blocks voltage-gated Na⁺ channels on nerve membranes. Ion channels mediate passive downhill ion flow = facilitated diffusion (Membrane Pt.2 p.6, 30). AC77 asked “which of the following is simple diffusion?” and keyed the voltage-gated Na⁺ channel; by Membrane Pt.2 p.6 ion flow through a channel is facilitated diffusion, not simple diffusion, so that recalled key is loose." },

    { t: "c", id: "B-C5", title: "Case 1: TTX, Cholera Toxin, ORS & Cystic Fibrosis", src: "Case 1 p.1 & Membrane Pt.2 p.29–33",
      html: "" },
    { t: "q", id: "B7", src: "Case 1", core: true, keep: true,
      q: "In cholera toxin poisoning, what type of membrane transport does the activated CFTR channel perform?",
      o: [
        "Cl⁻ uniport",
        "Cl⁻ symport",
        "Na⁺/Cl⁻ cotransport",
        "H⁺/Cl⁻ cotransport"
      ],
      a: 0,
      ex: "Cholera toxin constitutively activates Gsα → adenylyl cyclase → ↑ cAMP → PKA phosphorylates and opens CFTR, an apical Cl⁻ channel mediating passive Cl⁻ efflux (uniport) into the gut lumen, pulling Na⁺ and H₂O osmotically to cause rice-water diarrhea." },
    { t: "q", id: "B8", src: "AC77 · AC78 · Case 1", core: false, keep: true,
      q: "Tetrodotoxin (TTX) is a potent neurotoxin found in pufferfish. Tetrodotoxin interferes with the transmission of signals from nerves to muscles and causes an increasing paralysis of the muscles of the body. Tetrodotoxin poisoning can result in increased extracellular sodium matrix and can be fatal. What is its possible effect?",
      o: [
        "binding to the voltage-gated sodium channels and inhibiting the firing of action potentials",
        "binding to the voltage-gated sodium channels and increasing frequency of action potentials",
        "binding to the voltage-gated potassium channels and inhibiting the firing of action potentials",
        "binding to the voltage-gated potassium channels and decreasing amplitude of action potentials",
        "binding to the non-gated potassium channels and prolonging the refractory period"
      ],
      a: 0,
      ex: "TTX plugs the outer pore of voltage-gated Na⁺ channels, preventing the Na⁺ influx needed for membrane depolarization and action potential propagation (Membrane Pt.2 p.30)." },
    { t: "open", id: "B9", src: "Case 1 Q3–Q7", core: true,
      q: "(Case 1) Explain (1) why ORS uses equimolar NaCl + glucose (and why 50 g glucose, sports drinks, or pure water fail), and (2) why the Irish tourist with cystic fibrosis (CFTR mutation) did NOT develop cholera diarrhea.",
      ans: "(1) Cholera leaves apical SGLT1 intact: equimolar Na⁺ + glucose drives Na⁺/glucose cotransport into enterocytes, pulling water osmotically back into blood. Pure water lacks Na⁺/glucose so absorption is poor; excessive glucose (50 g) or sugary sports drinks make the gut lumen hyperosmotic, pulling MORE water out (osmotic diarrhea). (2) Cholera causes secretory diarrhea by locking CFTR Cl⁻ channels open via ↑ cAMP; a patient with mutated/absent CFTR (CF) cannot secrete Cl⁻ into the gut lumen, protecting against cholera-induced fluid loss (heterozygote advantage)." }
  ]
});
