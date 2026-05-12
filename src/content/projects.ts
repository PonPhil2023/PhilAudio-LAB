export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
};

export const projects: Project[] = [
  {
    slug: "labcem",
    title: "LabCEM",
    subtitle: "AI-assisted Computational Engineering Model for acoustic geometry design.",
    category: "Computational Design",
    description:
      "LabCEM is a computational engineering model platform exploring AI-assisted acoustic geometry generation, waveguide design, SDF-based modeling, and LEAP71-inspired workflows.",
    tags: ["AI", "CEM", "LEAP71", "SDF", "Acoustic Design"],
    image: "/images/projects/labcem.jpg"
  },
  {
    slug: "eclipse",
    title: "ECLIPSE Speaker",
    subtitle: "A PhilAudio Hi-Fi loudspeaker project.",
    category: "Acoustic Product",
    description:
      "ECLIPSE is a loudspeaker design project integrating acoustic measurement, CAD/CAE, enclosure design, and high-fidelity product aesthetics.",
    tags: ["Hi-Fi", "Speaker", "CAD", "Acoustic Measurement"],
    image: "/images/projects/eclipse.jpg"
  },
  {
    slug: "ath-waveguide",
    title: "ATH Waveguide Designer",
    subtitle: "GUI-based waveguide design and STL visualization tool.",
    category: "Acoustic Tool",
    description:
      "A desktop tool for ATH waveguide scripting, configuration generation, and STL visualization, supporting OS-SE, Tritonia, and Tritonia-M workflows.",
    tags: ["Waveguide", "ATH", "STL", "GUI", "Python"],
    image: "/images/projects/ath-waveguide.jpg"
  },
  {
    slug: "diy-nfs",
    title: "DIY NFS",
    subtitle: "DIY near-field scanner and directivity measurement research.",
    category: "Measurement System",
    description:
      "A research project exploring DIY near-field scanning, acoustic measurement automation, directivity visualization, and spinorama-style loudspeaker analysis.",
    tags: ["NFS", "Directivity", "Measurement", "Spinorama"],
    image: "/images/projects/diy-nfs.jpg"
  }
];

