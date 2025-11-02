import React from 'react';
import { useToggle } from '../../hooks/useToggle';

export const Home = () => {
  const { close, isOpen, open, toggle } = useToggle();
  return (
    <div className="container">
        {isOpen ? (
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente
              officiis laborum consectetur enim molestiae quaerat maxime ratione
              aliquid voluptas aliquam inventore asperiores fuga ex voluptatum vitae
              assumenda odit rerum nihil, natus nostrum corrupti saepe eveniet
              expedita. Dolorem molestiae architecto dicta, placeat dolores sint
              quaerat. Porro nostrum itaque laudantium suscipit laborum.
            </p>
        ) : (
            ""
        )
        }
      <button onClick={toggle}> show</button>
    </div>
  );
};
