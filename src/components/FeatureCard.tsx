import { type IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

interface Props {
    title: string;
    icon: IconDefinition;
    children: React.ReactNode;
}

export default function FeatureCard({ title, icon, children }: Props) {
  return (
    <div className="w-md text-center">
        <FontAwesomeIcon icon={icon} size="4x" className="mb-3" />
        <h3 className="mb-2">{title}</h3>
        <p>{children}</p>
    </div>
  )
}