import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "./InteractivePet.css"; // import the css for styling the pet

import IdleCat from "../../images/IdleCat.png"; // sprite sheet for original idle cat
import JumpCat from "../../images/JumpCat.png"; // sprite sheet for original jump cat
import IdleCatSiamese from "../../images/IdleCatSiamese.png"; // sprite sheet for siamese idle cat
import JumpCatSiamese from "../../images/JumpCatSiamese.png"; // sprite sheet for siamese jump cat

export default function InteractivePet({
  containerRef, // ref to the parent container to constrain movement
  initialPosition, // initial position of the pet {x, y}
  spriteType = "original", // type of cat sprite, default is original
}) {
  // dimensions of each frame in the sprite sheet
  const frameWidth = 32;
  const frameHeight = 32;

  // number of frames for idle and jump animations
  const idleFrames = 7;
  const jumpFrames = 4;

  // speed at which animation frames change (ms)
  const frameSpeed = 200;

  // ref to keep track of current animation type (idle or jump)
  const animationRef = useRef("idle");

  // state for current frame in sprite sheet
  const [frame, setFrame] = useState(0);

  // state for current animation type ("idle" or "jump")
  const [animation, setAnimation] = useState("idle");

  // state for target position where the pet will move
  const [target, setTarget] = useState(initialPosition || { x: 100, y: 0 });

  // state to track if the pet was clicked
  const [clicked, setClicked] = useState(false);

  // predefined dialogues when pet is clicked
  const dialogues = [
    "meow! 🐱",
    "purr... 😺",
    "feed me! 🍗",
    "let's play! 🎾",
    "nap time... 😴",
  ];

  // state for optional treats (currently unused)
  const [treats, setTreats] = useState(3);

  // state to trigger treat animation (currently unused)
  const [showTreatAnimation, setShowTreatAnimation] = useState(false);

  // state for current dialogue text to display on click
  const [currentDialogue, setCurrentDialogue] = useState("");

  // function to switch animation type and reset frame counter
  const switchAnimation = (newAnim) => {
    animationRef.current = newAnim; // update ref
    setAnimation(newAnim); // update state
    setFrame(0); // reset frame to start of new animation
  };

  // choose the sprites depending on sprite type
  const sprites =
    spriteType === "siamese"
      ? { idle: IdleCatSiamese, jump: JumpCatSiamese }
      : { idle: IdleCat, jump: JumpCat };

  // handle frame updates for animation
  useEffect(() => {
    const interval = setInterval(() => {
      setFrame(
        (prev) =>
          (prev + 1) %
          (animationRef.current === "idle" ? idleFrames : jumpFrames)
      ); // increment frame and loop back to 0 at end of animation
    }, frameSpeed);

    return () => clearInterval(interval); // cleanup interval on unmount
  }, []);

  // calculate ground position based on container height
  useEffect(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const groundY = rect.height - frameHeight; // bottom of container minus pet height
    setTarget((prev) => ({ ...prev, y: groundY }));
  }, [containerRef]);

  // logic for random wandering movement
  useEffect(() => {
    const wander = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const innerW = rect.width;
      const innerH = rect.height;
      const padding = 0;
      const maxJumpHeight = 80;
      const groundY = innerH - frameHeight - padding;
      const minY = Math.max(padding, groundY - maxJumpHeight);

      // generate random x and y within bounds
      let x = Math.random() * (innerW - frameWidth);
      let y = Math.random() * (groundY - minY) + minY;

      // clamp positions within container
      x = Math.max(padding, Math.min(innerW - frameWidth - padding, x));
      y = Math.max(padding, Math.min(innerH - frameHeight - padding, y));

      // set new target and animate jump
      setTarget({ x, y });
      switchAnimation("jump");

      // return to idle animation after 2 seconds
      setTimeout(() => switchAnimation("idle"), 2000);
    };

    const interval = setInterval(wander, 10000); // wander every 10 seconds
    return () => clearInterval(interval); // cleanup on unmount(resets)
  }, [containerRef]);

  return (
    <motion.div
      className="interactive-pet"
      drag
      dragElastic={0} // pet cannot stretch when dragged
      dragConstraints={containerRef} // constrain drag inside container
      animate={{ x: target.x, y: target.y }} // animate pet to target position
      transition={{ type: "spring", stiffness: 100, damping: 20 }} // smooth spring animation
      style={{
        backgroundImage: `url(${
          animation === "idle" ? sprites.idle : sprites.jump
        })`, // choose sprite
        backgroundPosition: `-${frame * frameWidth}px 0`, // show correct frame from sprite sheet
      }}
      onClick={() => {
        // pick a random dialogue
        const randomDialogue =
          dialogues[Math.floor(Math.random() * dialogues.length)];
        setCurrentDialogue(randomDialogue); // set dialogue text
        setClicked(true); // trigger clicked animation
        switchAnimation("jump"); // play jump animation

        // after 1 second, return to idle and hide dialogue
        setTimeout(() => {
          setClicked(false);
          setCurrentDialogue("");
          switchAnimation("idle");
        }, 1000);
      }}
    >
      {clicked && (
        <>
          <div className="clicked-heart">❤️</div> {/* heart appears on click */}
          <div className="clicked-dialogue">{currentDialogue}</div>{" "}
          {/* dialogue text */}
        </>
      )}
    </motion.div>
  );
}
