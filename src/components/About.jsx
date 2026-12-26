import { FiDownload } from 'react-icons/fi'
import Section from './Section'

export default function About() {
  return (
    <Section id="about" kicker="01 · About" title="Building reliable enterprise platforms">
      <div className="max-w-3xl space-y-4 text-base leading-relaxed text-body">
        <p>
          I&apos;m a ServiceNow Developer at <span className="font-semibold text-heading">Tata Consultancy Services</span>,
          where I design and deliver scalable ITSM solutions, custom applications, and enterprise
          integrations across DEV, TEST, and PROD instances.
        </p>
        <p>
          My work spans the full platform lifecycle — from <span className="text-accent-soft">Business Rules,
          Script Includes, and ACLs</span> to <span className="text-accent-soft">Flow Designer</span> automation,
          <span className="text-accent-soft"> IntegrationHub</span> pipelines connecting Moogsoft, Microsoft Entra ID,
          and Active Directory, and <span className="text-accent-soft">Performance Analytics</span> dashboards for
          executive leadership.
        </p>
        <p>
          Before ServiceNow, I built full-stack .NET and React applications at Cognizant, giving me a strong
          foundation across the modern web stack — C#, ASP.NET MVC, REST APIs, JWT auth, and SQL Server.
        </p>
        <p className="pt-1">
          For more details, please have a look at my{' '}
          <a
            href="/Dip-Bhowmick-Resume.pdf"
            download
            className="inline-flex items-center gap-1.5 font-semibold text-accent underline-offset-4 transition hover:text-accent-soft hover:underline"
          >
            <FiDownload size={16} /> Resume (PDF)
          </a>
        </p>
      </div>
    </Section>
  )
}