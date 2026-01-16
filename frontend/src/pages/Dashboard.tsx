import { Card, Col, List, Row, Space, Statistic, Typography } from 'antd';

const projectItems = [
  {
    title: 'Arena Rig V3',
    status: 'In review',
    updated: '2 hours ago',
  },
  {
    title: 'Festival Stage 9',
    status: 'Draft',
    updated: 'Yesterday',
  },
  {
    title: 'Studio Hang Plan',
    status: 'Approved',
    updated: '3 days ago',
  },
];

const equipmentItems = [
  {
    title: 'Motor Chain Hoist 1T',
    status: '12 in inventory',
  },
  {
    title: 'Steel Sling 2m',
    status: '42 in inventory',
  },
  {
    title: 'Shackle 3/4"',
    status: '86 in inventory',
  },
];

type DashboardProps = {
  variant?: 'projects' | 'equipment';
};

const Dashboard = ({ variant }: DashboardProps) => {
  const title =
    variant === 'projects'
      ? 'Projects Overview'
      : variant === 'equipment'
      ? 'Equipment Manager'
      : 'Rig Operations Overview';

  return (
    <Space direction="vertical" size="large" style={{ display: 'flex' }}>
      <div>
        <Typography.Title level={3} style={{ marginBottom: 0 }}>
          {title}
        </Typography.Title>
        <Typography.Text type="secondary">
          Centralize drafts, approvals, and equipment readiness for each rigging plan.
        </Typography.Text>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="Active Projects" value={12} suffix="/ 18" />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="Open Tasks" value={38} />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="Rig Safety Checks" value={96} suffix="%" />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={14}>
          <Card title="Recent Projects" extra={<Typography.Link>View all</Typography.Link>}>
            <List
              dataSource={projectItems}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    title={item.title}
                    description={`Status: ${item.status} · Updated ${item.updated}`}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card title="Equipment Snapshot">
            <List
              dataSource={equipmentItems}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta title={item.title} description={item.status} />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      <Card>
        <Typography.Title level={5}>Upcoming Integrations</Typography.Title>
        <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
          Connect Supabase here to sync projects, access control, and equipment inventory in
          real time.
        </Typography.Paragraph>
      </Card>
    </Space>
  );
};

export default Dashboard;
