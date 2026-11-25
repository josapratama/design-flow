import React from 'react';
import { TemplatesModal } from './TemplatesModal';
import { DesignProject } from '../types';

interface TemplateMarketplaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUseTemplate: (slides: DesignProject["slides"], mode: DesignProject["mode"]) => void;
  currentProject?: DesignProject | null;
  showToast?: (msg: string) => void;
}

/**
 * Unified Bridge: TemplateMarketplaceModal now redirects directly to the unified
 * Pusat Template (Template Hub) modal with the 'marketplace' tab preselected.
 */
export const TemplateMarketplaceModal: React.FC<TemplateMarketplaceModalProps> = ({
  isOpen,
  onClose,
  onUseTemplate,
  currentProject,
  showToast,
}) => {
  if (!isOpen) return null;

  return (
    <TemplatesModal
      initialTab="marketplace"
      onSelectTemplate={(t) => onUseTemplate(t.slides, t.category)}
      onAppendTemplate={(t) => onUseTemplate(t.slides, t.category)}
      currentSlideCount={currentProject?.slides?.length ?? 1}
      currentProject={currentProject}
      showToast={showToast}
      onClose={onClose}
    />
  );
};
