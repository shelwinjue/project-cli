import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { isIpAddress } from '@/utils';
import App from './App';
import './styles/global.css';

// 本地开发时支持通过 url 参数 ?token=xxx 传入登录凭证，写入 localStorage 后供请求层使用
const urlToken = new URLSearchParams(window.location.search).get('token');
const isLocalhost =
  window.location.hostname === 'localhost' || isIpAddress(window.location.hostname);
if (isLocalhost && urlToken) {
  window.localStorage.setItem('token', urlToken);

  // 写入后从地址栏移除 token 参数，避免凭证残留在 url 上
  const searchParams = new URLSearchParams(window.location.search);
  searchParams.delete('token');
  const restSearch = searchParams.toString();
  const cleanUrl = `${window.location.pathname}${restSearch ? `?${restSearch}` : ''}${window.location.hash}`;
  window.history.replaceState(window.history.state, '', cleanUrl);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <App />
  </BrowserRouter>,
);
