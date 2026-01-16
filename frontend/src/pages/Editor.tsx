import { Button, Card, Col, Divider, Row, Space, Tag, Typography } from 'antd';
import RigCanvas from '../canvas/RigCanvas';

const Editor = () => {
  return (
    <Space direction="vertical" size="large" style={{ display: 'flex' }}>
      <div>
        <Typography.Title level={3} style={{ marginBottom: 0 }}>
          Rigging Editor
        </Typography.Title>
        <Typography.Text type="secondary">
          Build rope paths, add anchor points, and validate load distribution.
        </Typography.Text>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} xl={18}>
          <Card
            title="Canvas"
            extra={<Tag color="blue">Auto-save enabled</Tag>}
            bodyStyle={{ padding: 16 }}
          >
            <RigCanvas />
          </Card>
        </Col>
        <Col xs={24} xl={6}>
          <Card title="Inspector" bodyStyle={{ padding: 16 }}>
            <Space direction="vertical" size="middle" style={{ display: 'flex' }}>
              <div>
                <Typography.Text strong>Selection</Typography.Text>
                <Divider style={{ margin: '8px 0' }} />
                <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
                  Select a node or rope segment to view tension, length, and equipment details.
                </Typography.Paragraph>
              </div>
              <div>
                <Typography.Text strong>Quick Actions</Typography.Text>
                <Divider style={{ margin: '8px 0' }} />
                <Space wrap>
                  <Button size="small">Add Anchor</Button>
                  <Button size="small">Insert Pulley</Button>
                  <Button size="small">Lock Grid</Button>
                </Space>
              </div>
            </Space>
          </Card>
        </Col>
      </Row>
    </Space>
  );
};

export default Editor;
