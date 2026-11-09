import React from "react";

interface NodePopupProps {
  isOpen: boolean;
  title: string;
  description: string;
  checked: boolean;
  onClose: () => void;
  onCheckedChange: (checked: boolean) => void;
}

export interface PopupData {
  open: boolean;
  checked: boolean;
  nodeId: string;
  title: string;
  description: string;
}

export const NodePopup: React.FC<NodePopupProps> = ({
  isOpen,
  title,
  description,
  checked,
  onClose,
  onCheckedChange,
}) => {
  if (!isOpen) return null;

  return (
    <div className="popup">
      <div className="popup-window">
        <button onClick={onClose}>✕</button>

        <h2>{title}</h2>

        <p>{description}</p>

        <label>
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onCheckedChange(e.target.checked)}
          />
          I have acquired this gear.
        </label>
      </div>
    </div>
  );
};