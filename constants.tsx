
import React from 'react';
import { 
  LayoutDashboard, 
  UserPlus, 
  Gamepad2, 
  Code2, 
  Settings2, 
  Package, 
  SlidersHorizontal,
  FolderOpen,
  Briefcase,
  LineChart,
  Wallet,
  Settings,
  ShieldCheck,
  Zap,
  Percent,
  History,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { MenuSection } from './types';

export const NAVIGATION_STRUCTURE: MenuSection[] = [
  {
    title: "全局",
    items: [
      { id: 'overview', label: '全景概览', icon: <LayoutDashboard size={18} />, path: '/overview' }
    ]
  },
  {
    title: "开发者中心 (CP)",
    items: [
      { id: 'account', label: '账号申请', icon: <UserPlus size={18} />, path: '/cp/account' },
      { id: 'games', label: '游戏管理', icon: <Gamepad2 size={18} />, path: '/cp/games' },
      { id: 'sdk', label: '接入 SDK', icon: <Code2 size={18} />, path: '/cp/sdk' },
      { 
        id: 'config', 
        label: '游戏配置', 
        icon: <Settings2 size={18} />, 
        path: '/cp/config',
        children: [
          { id: 'config-policy', label: '政策配置', path: '/cp/config/policy' },
          { id: 'config-login', label: '登录参数', path: '/cp/config/login' },
          { id: 'config-payment', label: '支付参数', path: '/cp/config/payment' },
          { id: 'config-shutdown', label: '关停', path: '/cp/config/shutdown' },
          { id: 'config-sms', label: '短信', path: '/cp/config/sms' },
        ]
      },
      { 
        id: 'packing', 
        label: '渠道打包', 
        icon: <Package size={18} />, 
        path: '/cp/packing',
        children: [
          { id: 'packing-version', label: '应用版本管理', path: '/cp/packing/version' },
          { id: 'packing-master', label: '母包管理', path: '/cp/packing/master' },
          { id: 'packing-hardening', label: '加固参数配置', path: '/cp/packing/hardening' },
          { id: 'packing-template', label: '打包模板', path: '/cp/packing/template' },
          { id: 'packing-task', label: '打包任务', path: '/cp/packing/task' },
        ]
      },
      { 
        id: 'params', 
        label: '在线参数配置', 
        icon: <SlidersHorizontal size={18} />, 
        path: '/cp/params',
        children: [
          { id: 'params-login', label: '登录配置', path: '/cp/params/login' },
          { id: 'params-payment', label: '支付配置', path: '/cp/params/payment' }
        ]
      },
      { id: 'assets', label: '素材库', icon: <FolderOpen size={18} />, path: '/cp/assets' }
    ]
  },
  {
    title: "合伙人中心",
    items: [
      { id: 'market', label: '选品大厅', icon: <Briefcase size={18} />, path: '/partner/market' },
      { id: 'tasks', label: '任务中心', icon: <CheckCircle2 size={18} />, path: '/partner/tasks' },
      { id: 'reports', label: '数据报表', icon: <LineChart size={18} />, path: '/partner/reports' },
      { id: 'wallet', label: '我的钱包', icon: <Wallet size={18} />, path: '/partner/wallet' },
      { id: 'settings', label: '账户设置', icon: <Settings size={18} />, path: '/partner/settings' }
    ]
  },
  {
    title: "平台管理",
    items: [
      { id: 'admin-dashboard', label: '管理看板', icon: <Zap size={18} />, path: '/admin/dashboard' },
      { id: 'commission', label: '分成配置', icon: <Percent size={18} />, path: '/admin/commission' },
      { id: 'lifecycle', label: '生命周期', icon: <History size={18} />, path: '/admin/lifecycle' },
      { id: 'audit', label: '准入审核', icon: <ShieldCheck size={18} />, path: '/admin/audit' },
      { id: 'permission', label: '权限管理', icon: <Lock size={18} />, path: '/admin/permission' }
    ]
  }
];
