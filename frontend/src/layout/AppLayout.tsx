import { ReactNode } from 'react';
import {
  AppstoreOutlined,
  BuildOutlined,
  DashboardOutlined,
  ProjectOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { Badge, Button, Layout, Menu, Segmented, Space, Typography } from 'antd';

const { Header, Sider, Content } = Layout;

export type NavigationKey = 'dashboard' | 'projects' | 'editor' | 'equipment';

type AppLayoutProps = {
  activeKey: NavigationKey;
  onSelect: (key: NavigationKey) => void;
  children: ReactNode;
};

const AppLayout = ({ activeKey, onSelect, children }: AppLayoutProps) => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={240} theme="dark">
        <div style={{ padding: '20px 24px' }}>
          <Space align="center">
            <AppstoreOutlined style={{ fontSize: 22, color: '#fff' }} />
            <Typography.Title
              level={4}
              style={{ color: '#fff', margin: 0, letterSpacing: 0.4 }}
            >
              rigdraw
            </Typography.Title>
          </Space>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[activeKey]}
          onClick={(info) => onSelect(info.key as NavigationKey)}
          items={[
            {
              key: 'dashboard',
              icon: <DashboardOutlined />,
              label: 'Dashboard',
            },
            {
              key: 'projects',
              icon: <ProjectOutlined />,
              label: 'Projects',
            },
            {
              key: 'editor',
              icon: <BuildOutlined />,
              label: 'Rigging Editor',
            },
            {
              key: 'equipment',
              icon: <SettingOutlined />,
              label: 'Equipment Manager',
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header
          style={{
            background: '#fff',
            borderBottom: '1px solid #f0f0f0',
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Space size="middle">
            <Typography.Text type="secondary">Active Project</Typography.Text>
            <Badge status="processing" text="Arena Rig V3" />
          </Space>
          <Space size="middle">
            <Segmented options={['Move', 'Rope', 'Anchor']} defaultValue="Rope" />
            <Button>Export PDF</Button>
            <Button type="primary">Save</Button>
          </Space>
        </Header>
        <Content style={{ padding: '24px', background: '#f5f7fb' }}>{children}</Content>
      </Layout>
    </Layout>
  );
};

export default AppLayout;
