import { Pause, Play } from "lucide-react";
import "./carousel-controls.css";

export function CarouselControls({ items, active, onSelect, paused, onToggle, hidePlayback = false }: {
  items: { id: string; label: string }[];
  active: number;
  onSelect: (index: number) => void;
  paused: boolean;
  onToggle: () => void;
  hidePlayback?: boolean;
}) {
  return <div className="trip-carousel-controls" role="group" aria-label="Escolher experiência">
    {items.map((item,index) => <button key={item.id} type="button" className="trip-carousel-dot" aria-label={item.label} aria-pressed={index === active} onClick={() => onSelect(index)}><span aria-hidden="true" /></button>)}
    {!hidePlayback && <button type="button" className="trip-carousel-play" onClick={onToggle} aria-label={paused ? "Reproduzir carrossel" : "Pausar carrossel"}>{paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}</button>}
  </div>;
}
