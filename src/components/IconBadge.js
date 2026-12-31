import React from 'react';
import {
  FaShieldAlt,
  FaTint,
  FaPaintBrush,
  FaTools,
  FaSyncAlt,
  FaClock,
  FaRulerCombined,
  FaLeaf,
  FaExpandArrowsAlt,
  FaWarehouse,
  FaHome,
  FaLayerGroup,
} from 'react-icons/fa';

const ICONS = {
  shield: FaShieldAlt,
  tint: FaTint,
  paint: FaPaintBrush,
  tools: FaTools,
  sync: FaSyncAlt,
  clock: FaClock,
  ruler: FaRulerCombined,
  leaf: FaLeaf,
  expand: FaExpandArrowsAlt,
  warehouse: FaWarehouse,
  home: FaHome,
  layers: FaLayerGroup,
};

const IconBadge = ({ name, className = '' }) => {
  const Icon = ICONS[name] || FaShieldAlt;
  return (
    <div
      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-teal/10 text-xl text-brand-teal ${className}`}
    >
      <Icon aria-hidden="true" />
    </div>
  );
};

export default IconBadge;
