import { PageEyebrow, PageHeaderRoot, PageLead, PageTitle } from '../styled-components';

export function PageHeader({ eyebrow, title, lead, actions }) {
  return (
    <PageHeaderRoot>
      <div>
        {eyebrow && <PageEyebrow>{eyebrow}</PageEyebrow>}
        <PageTitle>{title}</PageTitle>
        {lead && <PageLead>{lead}</PageLead>}
      </div>
      {actions}
    </PageHeaderRoot>
  );
}
