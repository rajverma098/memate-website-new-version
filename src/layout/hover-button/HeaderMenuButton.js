
"use client";
import React from "react";
import "./HeaderMenuButton.css";
const HeaderMenuButton = ({
    link1,
    link2,
    className = "",
    buttonTextdark,
    buttonTextlight,
    target,
    showButton1 = false,
    showButton2 = false,
    alignItem,
    onDemoClick,
}) => {
    const renderButton = (link, text, visible, extraClass = "") => {

        if (!visible) return null;

        return (
            <a
                href={link || "#"}
                target={target}
                rel={target === "_blank" ? "noopener noreferrer" : undefined}
                className={`tron-button-light-HeadT ${extraClass}`}
                onClick={onDemoClick}
            >
                <span>{text}</span>
            </a>
        );
    };

    return (
        <div
            className={`gridButtonStyle ${className} ${alignItem || ""}`}>
            {renderButton(
                link2,
                buttonTextlight,
                showButton2
            )}
            {renderButton(
                link1,
                buttonTextdark,
                showButton1,
                "tron-button-small138"
            )}

        </div>
    );
};

export default HeaderMenuButton;
