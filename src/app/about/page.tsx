"use client";

import { ContentPage } from "@/components/layout/content-page";
import { officialAbout, officialMission, officialSchemes, officialVision } from "@/lib/data/official";

export default function AboutPage() {
  return (
    <ContentPage
      crumbs={[{ label: "About EPFO" }]}
      title="About the Employees' Provident Fund Organisation"
      description="Ministry of Labour & Employment, Government of India."
    >
      <p>{officialAbout.lead}</p>
      <p>{officialAbout.history}</p>
      <p>{officialAbout.cbt}</p>
      <p>{officialAbout.schemesIntro}</p>
      <p>{officialAbout.training}</p>

      <h2>Our Mission</h2>
      <p>{officialMission}</p>

      <h2>Our Vision</h2>
      <p>Employees&apos; Provident Fund Organisation has a Vision to reposition itself as a World Class Social Security Organisation providing world class service to:</p>
      <ul>
        {officialVision.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2>EPFO Schemes</h2>
      {officialSchemes.map((scheme) => (
        <div key={scheme.name}>
          <h2>{scheme.name}</h2>
          <p>{scheme.body}</p>
        </div>
      ))}
    </ContentPage>
  );
}
