import React from 'react'

function FrontendSkills() {
  return (
    <div className="mySkillSectionHolder">
      <div className="mySkillSectionIcon">
        <img loading="lazy" decoding="async" width="40" height="40" src="/images/frontend.svg" alt="" />
      </div>

      <h5 className="mySkillSectionTitle">FrontEND</h5>
      <ul className="mySkillSectionSkills">

        <li>
          <img loading="lazy" decoding="async" width="20" height="20" src="/images/skills/javascript.svg" alt="" />
          JavaScript
        </li>
        <li>
          <img loading="lazy" decoding="async" width="20" height="20" src="/images/skills/typescript.svg" alt="" />
          TypeScript
        </li>
        <li>
          <img loading="lazy" decoding="async" width="20" height="20" src="/images/skills/react.svg" alt="" />
          React
        </li>
        <li>
          <img loading="lazy" decoding="async" width="20" height="20" src="/images/skills/redux.svg" alt="" />
          Redux
        </li>
        <li>
          <img loading="lazy" decoding="async" width="20" height="20" src="/images/skills/react.svg" alt="" />
          React Native
        </li>
        <li>
          <img loading="lazy" decoding="async" width="20" height="20" src="/images/skills/sass.svg" alt="" />
          SASS
        </li>
        <li>
          <img loading="lazy" decoding="async" width="20" height="20" src="/images/skills/uikitten-small.png" alt="" />
          UI Kitten
        </li>
        {/* <li>
          <img src="/images/skills/framermotion.png" alt=""/>
          Framer Motion
        </li> */}
        <li>
          <img loading="lazy" decoding="async" width="20" height="20" src="/images/skills/materialize.svg" alt="" />
          Materialize
        </li>



      </ul>
    </div>
  )
}

export default FrontendSkills
