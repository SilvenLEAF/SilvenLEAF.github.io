import React from 'react'

function BackendSkills() {
  return (
    <div className="mySkillSectionHolder">
      <div className="mySkillSectionIcon">
        <img loading="lazy" decoding="async" width="40" height="40" src="/images/backend.png" alt="" />
      </div>

      <h5 className="mySkillSectionTitle">BackEND (Main Skill)</h5>
      <ul className="mySkillSectionSkills">
        <li>
          <img loading="lazy" decoding="async" width="20" height="20" src="/images/skills/nodejs.svg" alt="NodeJs" />
          NodeJs
        </li>
        <li>
          <img loading="lazy" decoding="async" width="20" height="20" src="/images/skills/typescript.svg" alt="TypeScript" />
          TypeScript
        </li>
        <li>
          <img loading="lazy" decoding="async" width="20" height="20" src="/images/skills/express.svg" alt="ExpressJs" />
          ExpressJs
        </li>
        <li>
          <img loading="lazy" decoding="async" width="20" height="20" src="/images/skills/mongodb.svg" alt="MongoDB" />
          MongoDB
        </li>
        <li>
          <img loading="lazy" decoding="async" width="20" height="20" src="/images/skills/postgresql.svg" alt="PostgreSQL" />
          PostgreSQL
        </li>
        <li>
          <img loading="lazy" decoding="async" width="20" height="20" src="/images/skills/hapi-small.png" alt="HapiJs" />
          HapiJs framework
        </li>
        <li>
          <img loading="lazy" decoding="async" width="20" height="20" src="/images/skills/oauth.svg" alt="Loopback" />
          Loopback framework
        </li>
        <li>
          <img loading="lazy" decoding="async" width="20" height="20" src="/images/skills/api.avif" alt="REST API" />
          REST API
        </li>
        {/* <li>
          <img src="/images/skills/graphql.svg" alt=""/>
          GraphQL
        </li> */}
        {/* <li>
          <img src="/images/skills/stripe.svg" alt=""/>
          Stripe
        </li> */}
        {/* <li>
          <img src="/images/skills/socketio.svg" alt=""/>
          Socket.IO
        </li> */}
      </ul>
    </div>
  )
}

export default BackendSkills
