"use client";

import React from "react";
import { Timeline } from "@/components/ui/timeline";

export function ProcessSection() {
 const timelineData = [
  {
    title: "01",
    date: "Analyse & Diagnostic",
    content: (
      <div className="space-y-4">
        <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          Étude de Faisabilité & Génie
        </h4>
        <p className="font-nohemi text-base text-white/60 max-w-lg">
          Tout projet d'envergure débute par une analyse technique rigoureuse. 
          Nous évaluons les contraintes structurelles et territoriales pour définir une 
          stratégie adaptée aux besoins de génie civil et d'urbanisme en RDC.
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/50">
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Études de génie civil (ponts, routes, structures) </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Diagnostics urbanistiques et architecturaux </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Audit des infrastructures de télécommunications </li>
        </ul>
      </div>
    ),
  },
  {
    title: "02",
    date: "Conception & Modélisation",
    content: (
      <div className="space-y-4">
        <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          Ingénierie Digitale & 3D
        </h4>
        <p className="font-nohemi text-base text-white/60 max-w-lg">
          Nous transformons les concepts en maquettes numériques précises. 
          Cette phase intègre la rigueur de l'ingénierie et l'esthétique architecturale 
          pour garantir des ouvrages fonctionnels et durables.
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/50">
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Modélisation avancée sur ArchiCAD et SketchUp </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Rendus immersifs et visualisation via Lumion </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Conception de plans techniques et d'exécution</li>
        </ul>
      </div>
    ),
  },
  {
    title: "03",
    date: "Planification & Logistique",
    content: (
      <div className="space-y-4">
        <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          Management & Fournitures
        </h4>
        <p className="font-nohemi text-base text-white/60 max-w-lg">
          Nous structurons la mise en œuvre opérationnelle en optimisant les ressources. 
          Notre rôle de fournisseur et prestataire de services nous permet d'anticiper 
          les besoins matériels pour une exécution fluide.
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/50">
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Gestion de l'approvisionnement et des services </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Planification des étapes de construction </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Coordination multi-secteurs (BTP & Télécoms) </li>
        </ul>
      </div>
    ),
  },
  {
    title: "04",
    date: "Exécution & Livraison",
    content: (
      <div className="space-y-4">
        <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          Suivi & Performance Terrain
        </h4>
        <p className="font-nohemi text-base text-white/60 max-w-lg">
          La phase finale assure la parfaite conformité entre les études et la réalité. 
          Nous supervisons chaque étape de l'exécution pour garantir la pérennité 
          et la sécurité de chaque infrastructure livrée.
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/50">
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Supervision technique et suivi de chantier </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Contrôle de conformité des ouvrages </li>
          <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent-blue" />Réception et maintenance des systèmes </li>
        </ul>
      </div>
    ),
  },
];

  return (
    <section
	  id="process"
	  className="relative min-h-screen w-full py-32 md:py-48 bg-black"
	>
	  {/* Background gradient */}
	  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-blue/[0.02] to-transparent" />

	  <div className="swiss-container relative z-10">
		{/* Section header */}
		<div className="mb-16 md:mb-24 max-w-7xl mx-auto px-4 md:px-8 lg:px-10">
		  <div>
			<span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40 block mb-4">
			  Méthodologie & Performance
			</span>
			<h2 className="font-harmond text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
			  Notre Processus
			</h2>
			<p className="font-nohemi text-lg text-white/50 max-w-xl">
			  Une approche d'ingénierie rigoureuse alliée à une expertise multi-sectorielle 
			  pour transformer vos besoins complexes en infrastructures durables et solutions techniques performantes.
			</p>
		  </div>
		</div>

		{/* Timeline */}
		<Timeline data={timelineData} />
	  </div>
	</section>
  );
}
