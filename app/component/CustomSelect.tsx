'use client';
import { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import styles from './customerSelect.module.css';

interface CustomSelectProps {
    options: string[];
    descriptions: Record<string, string>;
    value: string;
    onChange: (value: string) => void;
}

export default function CustomSelect({ options, descriptions, value, onChange }: CustomSelectProps) {
    const [open, setOpen] = useState(false);
    const [hovered, setHovered] = useState<string | null>(null);
    const [tooltipPos, setTooltipPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });
    const [selectPos, setSelectPos] = useState<{ top: number; left: number; width: number }>({ top: 0, left: 0, width: 0 });

    const containerRef = useRef<HTMLDivElement>(null);

    const toggleOpen = () => {
        if (!open && containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            setSelectPos({ top: rect.bottom + window.scrollY, left: rect.left + window.scrollX, width: rect.width });
        }
        setOpen(!open);
    };

    const handleMouseEnter = (opt: string, e: React.MouseEvent<HTMLDivElement>) => {
        setHovered(opt);
        const rect = (e.target as HTMLDivElement).getBoundingClientRect();
        setTooltipPos({ top: rect.top + rect.height / 2 + window.scrollY, left: rect.right + 8 + window.scrollX });
    };

    const handleMouseLeave = () => {
        setHovered(null);
    };

    return (
        <div className={styles.customSelect} ref={containerRef}>
            <div className={styles.selected} onClick={toggleOpen}>
                {value || '-- Seleziona --'}
            </div>
            {open &&
                createPortal(
                    <>
                        <div
                            className={styles.options}
                            style={{
                                position: 'absolute',
                                top: selectPos.top,
                                left: selectPos.left,
                                width: selectPos.width,
                            }}
                        >
                            {options.map((opt) => (
                                <div
                                    key={opt}
                                    className={styles.option}
                                    onMouseEnter={(e) => handleMouseEnter(opt, e)}
                                    onMouseLeave={handleMouseLeave}
                                    onClick={() => { onChange(opt); setOpen(false); }}
                                >
                                    {opt}
                                </div>
                            ))}
                        </div>

                        {hovered && (
                            <div
                                className={styles.tooltip}
                                style={{
                                    position: 'absolute',
                                    top: tooltipPos.top,
                                    left: tooltipPos.left,
                                }}
                            >
                                {descriptions[hovered]}
                            </div>
                        )}
                    </>,
                    document.body
                )}
        </div>
    );
}