'use client';

import { Layout, Menu } from 'antd';
import {
  AppstoreOutlined,
  MinusSquareOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import Link from 'next/link';
import { useContext, useEffect, useState } from 'react';

export default function AdminSideBar() {
  const { Sider } = Layout;
  return (
    <Sider>
      <Menu
        className='h-[100vh-180px]'
        mode='inline'
        defaultSelectedKeys={['dashboard']}
        items={[
          {
            key: 'grp',
            label: 'DACC',
            type: 'group',
            children: [
              {
                key: 'dashboard',
                label: <Link href={'/dashboard'}>Dashboard</Link>,
                icon: <AppstoreOutlined />,
              },
            ],
          },
        ]}
      />
    </Sider>
  );
}
