import React from "react";
export const Contact = props => {
  document.title = `Contact ${props.title}`;
  return (
    <section>
      <h2>Contact</h2>
      <ul>
        <li>
          <p>
            Email:{" "}
            <a href="mailto:688414+bjarkt@users.noreply.github.com">
              688414+bjarkt@users.noreply.github.com
            </a>
          </p>
        </li>
      </ul>
    </section>
  );
};
