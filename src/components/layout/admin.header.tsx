'use client';
import { AdminContext } from '@/library/admin.context';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import { Button, Layout } from 'antd';
import { useContext, useEffect, useState } from 'react';
import { DownOutlined, SmileOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Dropdown, Space } from 'antd';
import { signOut } from 'next-auth/react';

const AdminHeader = (props: any) => {
  const { session } = props;
  const { Header } = Layout;

  return (
    <>
      <Header
        style={{
          padding: 0,
          display: 'flex',
          background: '#f5f5f5',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      ></Header>
    </>
  );
};

export default AdminHeader;
