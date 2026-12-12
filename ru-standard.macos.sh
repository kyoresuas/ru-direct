#!/bin/sh
# RU Direct ru-standard: российские подсети напрямую, мимо VPN
# Обновлено: 2026-12-12T17:39:15.607Z
# https://github.com/kyoresuas/ru-direct
# Запуск: sudo sh ru-standard.macos.sh <шлюз IPv4> [шлюз IPv6]
GW="${1:?укажите шлюз IPv4}"
GW6="${2:-}"
route -n add -net 5.45.192.0/18 "$GW" >/dev/null
route -n add -net 5.61.16.0/21 "$GW" >/dev/null
route -n add -net 5.61.232.0/21 "$GW" >/dev/null
route -n add -net 5.101.40.0/22 "$GW" >/dev/null
route -n add -net 5.181.60.0/22 "$GW" >/dev/null
route -n add -net 5.188.140.0/22 "$GW" >/dev/null
route -n add -net 5.189.216.0/23 "$GW" >/dev/null
route -n add -net 5.255.192.0/18 "$GW" >/dev/null
route -n add -net 23.105.237.12/32 "$GW" >/dev/null
route -n add -net 31.44.8.0/21 "$GW" >/dev/null
route -n add -net 31.129.52.194/32 "$GW" >/dev/null
route -n add -net 31.130.142.0/23 "$GW" >/dev/null
route -n add -net 31.132.32.0/23 "$GW" >/dev/null
route -n add -net 31.132.34.0/24 "$GW" >/dev/null
route -n add -net 31.177.104.0/22 "$GW" >/dev/null
route -n add -net 31.184.228.0/23 "$GW" >/dev/null
route -n add -net 31.192.180.102/32 "$GW" >/dev/null
route -n add -net 37.9.51.0/24 "$GW" >/dev/null
route -n add -net 37.9.64.0/18 "$GW" >/dev/null
route -n add -net 37.9.245.41/32 "$GW" >/dev/null
route -n add -net 37.9.245.58/32 "$GW" >/dev/null
route -n add -net 37.139.32.0/22 "$GW" >/dev/null
route -n add -net 37.139.40.0/22 "$GW" >/dev/null
route -n add -net 37.140.128.0/18 "$GW" >/dev/null
route -n add -net 37.220.161.0/24 "$GW" >/dev/null
route -n add -net 37.220.162.0/23 "$GW" >/dev/null
route -n add -net 37.230.168.0/23 "$GW" >/dev/null
route -n add -net 37.230.172.0/22 "$GW" >/dev/null
route -n add -net 37.230.240.0/24 "$GW" >/dev/null
route -n add -net 45.9.26.244/32 "$GW" >/dev/null
route -n add -net 45.12.124.27/32 "$GW" >/dev/null
route -n add -net 45.12.124.40/32 "$GW" >/dev/null
route -n add -net 45.12.124.92/32 "$GW" >/dev/null
route -n add -net 45.12.124.237/32 "$GW" >/dev/null
route -n add -net 45.84.128.0/22 "$GW" >/dev/null
route -n add -net 45.134.125.71/32 "$GW" >/dev/null
route -n add -net 45.136.20.0/22 "$GW" >/dev/null
route -n add -net 45.155.92.19/32 "$GW" >/dev/null
route -n add -net 46.21.244.0/22 "$GW" >/dev/null
route -n add -net 46.42.191.0/24 "$GW" >/dev/null
route -n add -net 46.61.198.242/32 "$GW" >/dev/null
route -n add -net 46.61.214.90/32 "$GW" >/dev/null
route -n add -net 46.61.237.34/32 "$GW" >/dev/null
route -n add -net 46.161.43.0/24 "$GW" >/dev/null
route -n add -net 46.226.122.0/24 "$GW" >/dev/null
route -n add -net 46.235.184.0/23 "$GW" >/dev/null
route -n add -net 46.235.186.0/24 "$GW" >/dev/null
route -n add -net 46.235.188.0/23 "$GW" >/dev/null
route -n add -net 46.243.210.0/23 "$GW" >/dev/null
route -n add -net 46.243.227.60/32 "$GW" >/dev/null
route -n add -net 51.250.0.0/17 "$GW" >/dev/null
route -n add -net 62.33.186.154/32 "$GW" >/dev/null
route -n add -net 62.33.186.161/32 "$GW" >/dev/null
route -n add -net 62.33.186.162/32 "$GW" >/dev/null
route -n add -net 62.33.186.167/32 "$GW" >/dev/null
route -n add -net 62.33.186.174/32 "$GW" >/dev/null
route -n add -net 62.33.186.181/32 "$GW" >/dev/null
route -n add -net 62.33.186.188/32 "$GW" >/dev/null
route -n add -net 62.33.186.195/32 "$GW" >/dev/null
route -n add -net 62.33.186.202/32 "$GW" >/dev/null
route -n add -net 62.76.11.223/32 "$GW" >/dev/null
route -n add -net 62.76.205.3/32 "$GW" >/dev/null
route -n add -net 62.76.205.110/32 "$GW" >/dev/null
route -n add -net 62.76.205.134/32 "$GW" >/dev/null
route -n add -net 62.84.112.0/20 "$GW" >/dev/null
route -n add -net 62.217.160.0/20 "$GW" >/dev/null
route -n add -net 77.50.202.25/32 "$GW" >/dev/null
route -n add -net 77.75.152.0/21 "$GW" >/dev/null
route -n add -net 77.88.0.0/18 "$GW" >/dev/null
route -n add -net 77.105.176.74/32 "$GW" >/dev/null
route -n add -net 77.105.176.97/32 "$GW" >/dev/null
route -n add -net 77.105.184.159/32 "$GW" >/dev/null
route -n add -net 77.220.216.0/24 "$GW" >/dev/null
route -n add -net 77.220.218.0/24 "$GW" >/dev/null
route -n add -net 77.220.220.0/23 "$GW" >/dev/null
route -n add -net 77.220.223.0/24 "$GW" >/dev/null
route -n add -net 77.223.108.162/32 "$GW" >/dev/null
route -n add -net 77.223.109.226/32 "$GW" >/dev/null
route -n add -net 77.223.109.228/32 "$GW" >/dev/null
route -n add -net 77.223.109.230/32 "$GW" >/dev/null
route -n add -net 78.41.110.0/23 "$GW" >/dev/null
route -n add -net 78.155.198.0/24 "$GW" >/dev/null
route -n add -net 78.159.249.0/24 "$GW" >/dev/null
route -n add -net 79.137.139.0/24 "$GW" >/dev/null
route -n add -net 79.137.157.0/24 "$GW" >/dev/null
route -n add -net 79.137.164.0/24 "$GW" >/dev/null
route -n add -net 79.137.174.0/23 "$GW" >/dev/null
route -n add -net 79.137.180.0/24 "$GW" >/dev/null
route -n add -net 79.137.183.0/24 "$GW" >/dev/null
route -n add -net 79.137.240.0/21 "$GW" >/dev/null
route -n add -net 80.66.92.0/22 "$GW" >/dev/null
route -n add -net 80.67.40.0/22 "$GW" >/dev/null
route -n add -net 80.79.78.0/24 "$GW" >/dev/null
route -n add -net 80.94.84.0/22 "$GW" >/dev/null
route -n add -net 80.243.79.3/32 "$GW" >/dev/null
route -n add -net 80.243.79.4/31 "$GW" >/dev/null
route -n add -net 80.243.79.8/32 "$GW" >/dev/null
route -n add -net 80.243.79.22/32 "$GW" >/dev/null
route -n add -net 80.243.79.69/32 "$GW" >/dev/null
route -n add -net 80.243.79.71/32 "$GW" >/dev/null
route -n add -net 80.243.79.93/32 "$GW" >/dev/null
route -n add -net 80.243.79.156/32 "$GW" >/dev/null
route -n add -net 80.243.79.158/32 "$GW" >/dev/null
route -n add -net 80.243.79.198/32 "$GW" >/dev/null
route -n add -net 80.243.79.219/32 "$GW" >/dev/null
route -n add -net 80.243.79.222/32 "$GW" >/dev/null
route -n add -net 81.26.176.0/20 "$GW" >/dev/null
route -n add -net 81.161.98.0/23 "$GW" >/dev/null
route -n add -net 81.222.127.0/24 "$GW" >/dev/null
route -n add -net 82.138.40.0/24 "$GW" >/dev/null
route -n add -net 82.146.53.58/32 "$GW" >/dev/null
route -n add -net 82.196.135.61/32 "$GW" >/dev/null
route -n add -net 82.202.189.125/32 "$GW" >/dev/null
route -n add -net 82.202.189.136/32 "$GW" >/dev/null
route -n add -net 82.202.190.46/32 "$GW" >/dev/null
route -n add -net 82.202.190.59/32 "$GW" >/dev/null
route -n add -net 82.202.190.94/32 "$GW" >/dev/null
route -n add -net 82.202.190.99/32 "$GW" >/dev/null
route -n add -net 82.202.190.114/32 "$GW" >/dev/null
route -n add -net 82.202.190.153/32 "$GW" >/dev/null
route -n add -net 82.202.190.240/32 "$GW" >/dev/null
route -n add -net 83.69.196.230/32 "$GW" >/dev/null
route -n add -net 83.149.14.208/32 "$GW" >/dev/null
route -n add -net 83.166.232.0/21 "$GW" >/dev/null
route -n add -net 83.166.248.0/21 "$GW" >/dev/null
route -n add -net 83.167.27.4/32 "$GW" >/dev/null
route -n add -net 83.217.216.0/22 "$GW" >/dev/null
route -n add -net 83.222.28.0/22 "$GW" >/dev/null
route -n add -net 84.23.52.0/22 "$GW" >/dev/null
route -n add -net 84.201.128.0/18 "$GW" >/dev/null
route -n add -net 84.252.128.0/20 "$GW" >/dev/null
route -n add -net 84.252.144.0/22 "$GW" >/dev/null
route -n add -net 84.252.149.0/24 "$GW" >/dev/null
route -n add -net 84.252.150.0/23 "$GW" >/dev/null
route -n add -net 84.252.152.0/24 "$GW" >/dev/null
route -n add -net 84.252.160.0/19 "$GW" >/dev/null
route -n add -net 85.142.19.102/32 "$GW" >/dev/null
route -n add -net 85.142.115.0/24 "$GW" >/dev/null
route -n add -net 85.158.185.0/24 "$GW" >/dev/null
route -n add -net 85.192.32.0/22 "$GW" >/dev/null
route -n add -net 85.198.76.0/22 "$GW" >/dev/null
route -n add -net 85.198.115.115/32 "$GW" >/dev/null
route -n add -net 85.198.115.116/32 "$GW" >/dev/null
route -n add -net 85.202.165.114/32 "$GW" >/dev/null
route -n add -net 85.233.75.14/32 "$GW" >/dev/null
route -n add -net 87.226.162.216/32 "$GW" >/dev/null
route -n add -net 87.239.104.0/21 "$GW" >/dev/null
route -n add -net 87.240.128.0/18 "$GW" >/dev/null
route -n add -net 87.242.112.0/22 "$GW" >/dev/null
route -n add -net 87.245.154.0/24 "$GW" >/dev/null
route -n add -net 87.250.224.0/19 "$GW" >/dev/null
route -n add -net 87.251.92.0/23 "$GW" >/dev/null
route -n add -net 89.104.112.0/23 "$GW" >/dev/null
route -n add -net 89.109.251.19/32 "$GW" >/dev/null
route -n add -net 89.169.90.10/31 "$GW" >/dev/null
route -n add -net 89.169.128.0/18 "$GW" >/dev/null
route -n add -net 89.188.118.150/32 "$GW" >/dev/null
route -n add -net 89.208.84.0/22 "$GW" >/dev/null
route -n add -net 89.208.196.0/22 "$GW" >/dev/null
route -n add -net 89.208.208.0/22 "$GW" >/dev/null
route -n add -net 89.208.216.0/21 "$GW" >/dev/null
route -n add -net 89.208.226.45/32 "$GW" >/dev/null
route -n add -net 89.208.226.50/32 "$GW" >/dev/null
route -n add -net 89.208.228.0/22 "$GW" >/dev/null
route -n add -net 89.221.228.0/22 "$GW" >/dev/null
route -n add -net 89.221.232.0/21 "$GW" >/dev/null
route -n add -net 89.223.9.0/24 "$GW" >/dev/null
route -n add -net 89.232.188.0/23 "$GW" >/dev/null
route -n add -net 89.248.204.194/32 "$GW" >/dev/null
route -n add -net 89.248.230.0/24 "$GW" >/dev/null
route -n add -net 90.156.148.0/22 "$GW" >/dev/null
route -n add -net 90.156.212.0/22 "$GW" >/dev/null
route -n add -net 90.156.216.0/22 "$GW" >/dev/null
route -n add -net 90.156.232.0/21 "$GW" >/dev/null
route -n add -net 90.156.247.0/24 "$GW" >/dev/null
route -n add -net 91.185.82.26/32 "$GW" >/dev/null
route -n add -net 91.194.226.0/23 "$GW" >/dev/null
route -n add -net 91.199.205.0/24 "$GW" >/dev/null
route -n add -net 91.203.225.0/24 "$GW" >/dev/null
route -n add -net 91.205.181.83/32 "$GW" >/dev/null
route -n add -net 91.205.183.83/32 "$GW" >/dev/null
route -n add -net 91.206.100.0/23 "$GW" >/dev/null
route -n add -net 91.206.127.0/24 "$GW" >/dev/null
route -n add -net 91.208.248.0/24 "$GW" >/dev/null
route -n add -net 91.209.76.0/24 "$GW" >/dev/null
route -n add -net 91.212.64.0/24 "$GW" >/dev/null
route -n add -net 91.213.144.109/32 "$GW" >/dev/null
route -n add -net 91.213.144.193/32 "$GW" >/dev/null
route -n add -net 91.213.144.237/32 "$GW" >/dev/null
route -n add -net 91.215.36.177/32 "$GW" >/dev/null
route -n add -net 91.215.37.131/32 "$GW" >/dev/null
route -n add -net 91.215.37.132/32 "$GW" >/dev/null
route -n add -net 91.215.37.198/31 "$GW" >/dev/null
route -n add -net 91.215.37.200/31 "$GW" >/dev/null
route -n add -net 91.215.37.245/32 "$GW" >/dev/null
route -n add -net 91.215.38.85/32 "$GW" >/dev/null
route -n add -net 91.215.38.86/32 "$GW" >/dev/null
route -n add -net 91.217.102.0/23 "$GW" >/dev/null
route -n add -net 91.217.180.0/24 "$GW" >/dev/null
route -n add -net 91.217.194.0/24 "$GW" >/dev/null
route -n add -net 91.217.233.0/24 "$GW" >/dev/null
route -n add -net 91.218.132.0/22 "$GW" >/dev/null
route -n add -net 91.219.224.0/22 "$GW" >/dev/null
route -n add -net 91.221.164.0/23 "$GW" >/dev/null
route -n add -net 91.221.198.0/23 "$GW" >/dev/null
route -n add -net 91.223.63.0/24 "$GW" >/dev/null
route -n add -net 91.223.93.0/24 "$GW" >/dev/null
route -n add -net 91.224.234.189/32 "$GW" >/dev/null
route -n add -net 91.227.91.0/24 "$GW" >/dev/null
route -n add -net 91.230.107.0/24 "$GW" >/dev/null
route -n add -net 91.231.132.0/22 "$GW" >/dev/null
route -n add -net 91.231.235.0/24 "$GW" >/dev/null
route -n add -net 91.231.239.0/24 "$GW" >/dev/null
route -n add -net 91.232.6.0/23 "$GW" >/dev/null
route -n add -net 91.233.216.0/22 "$GW" >/dev/null
route -n add -net 91.236.48.0/22 "$GW" >/dev/null
route -n add -net 91.238.111.0/24 "$GW" >/dev/null
route -n add -net 91.238.120.185/32 "$GW" >/dev/null
route -n add -net 91.240.170.0/23 "$GW" >/dev/null
route -n add -net 92.38.217.0/24 "$GW" >/dev/null
route -n add -net 92.51.23.10/32 "$GW" >/dev/null
route -n add -net 92.53.68.16/32 "$GW" >/dev/null
route -n add -net 92.63.177.245/32 "$GW" >/dev/null
route -n add -net 92.255.1.0/24 "$GW" >/dev/null
route -n add -net 92.255.3.0/24 "$GW" >/dev/null
route -n add -net 92.255.13.0/24 "$GW" >/dev/null
route -n add -net 92.255.15.0/24 "$GW" >/dev/null
route -n add -net 92.255.112.0/20 "$GW" >/dev/null
route -n add -net 93.77.160.0/19 "$GW" >/dev/null
route -n add -net 93.92.113.0/24 "$GW" >/dev/null
route -n add -net 93.93.89.0/24 "$GW" >/dev/null
route -n add -net 93.93.91.0/24 "$GW" >/dev/null
route -n add -net 93.158.128.0/18 "$GW" >/dev/null
route -n add -net 93.183.78.37/32 "$GW" >/dev/null
route -n add -net 93.186.224.0/20 "$GW" >/dev/null
route -n add -net 94.79.5.0/24 "$GW" >/dev/null
route -n add -net 94.79.6.0/24 "$GW" >/dev/null
route -n add -net 94.79.19.57/32 "$GW" >/dev/null
route -n add -net 94.79.51.0/24 "$GW" >/dev/null
route -n add -net 94.100.176.0/20 "$GW" >/dev/null
route -n add -net 94.124.200.0/22 "$GW" >/dev/null
route -n add -net 94.124.206.0/23 "$GW" >/dev/null
route -n add -net 94.139.244.0/22 "$GW" >/dev/null
route -n add -net 94.139.253.227/32 "$GW" >/dev/null
route -n add -net 95.81.106.29/32 "$GW" >/dev/null
route -n add -net 95.108.128.0/17 "$GW" >/dev/null
route -n add -net 95.129.232.62/32 "$GW" >/dev/null
route -n add -net 95.129.232.159/32 "$GW" >/dev/null
route -n add -net 95.129.232.210/32 "$GW" >/dev/null
route -n add -net 95.129.236.72/32 "$GW" >/dev/null
route -n add -net 95.129.236.157/32 "$GW" >/dev/null
route -n add -net 95.142.192.0/20 "$GW" >/dev/null
route -n add -net 95.156.79.220/32 "$GW" >/dev/null
route -n add -net 95.163.32.0/19 "$GW" >/dev/null
route -n add -net 95.163.92.66/32 "$GW" >/dev/null
route -n add -net 95.163.133.0/24 "$GW" >/dev/null
route -n add -net 95.163.138.155/32 "$GW" >/dev/null
route -n add -net 95.163.180.0/22 "$GW" >/dev/null
route -n add -net 95.163.208.0/21 "$GW" >/dev/null
route -n add -net 95.163.216.0/22 "$GW" >/dev/null
route -n add -net 95.163.248.0/21 "$GW" >/dev/null
route -n add -net 95.167.23.5/32 "$GW" >/dev/null
route -n add -net 95.167.23.6/31 "$GW" >/dev/null
route -n add -net 95.167.154.115/32 "$GW" >/dev/null
route -n add -net 95.167.245.92/32 "$GW" >/dev/null
route -n add -net 95.167.245.141/32 "$GW" >/dev/null
route -n add -net 95.173.128.0/21 "$GW" >/dev/null
route -n add -net 95.173.136.0/23 "$GW" >/dev/null
route -n add -net 95.173.138.0/24 "$GW" >/dev/null
route -n add -net 95.173.140.0/22 "$GW" >/dev/null
route -n add -net 95.173.144.0/20 "$GW" >/dev/null
route -n add -net 95.181.177.60/32 "$GW" >/dev/null
route -n add -net 95.181.177.99/32 "$GW" >/dev/null
route -n add -net 95.181.181.235/32 "$GW" >/dev/null
route -n add -net 95.181.182.182/31 "$GW" >/dev/null
route -n add -net 95.181.182.185/32 "$GW" >/dev/null
route -n add -net 95.213.0.0/17 "$GW" >/dev/null
route -n add -net 103.76.52.0/22 "$GW" >/dev/null
route -n add -net 109.120.180.0/22 "$GW" >/dev/null
route -n add -net 109.120.188.0/22 "$GW" >/dev/null
route -n add -net 109.207.0.0/20 "$GW" >/dev/null
route -n add -net 109.232.248.1/32 "$GW" >/dev/null
route -n add -net 109.235.160.0/21 "$GW" >/dev/null
route -n add -net 109.238.88.0/24 "$GW" >/dev/null
route -n add -net 109.238.90.0/24 "$GW" >/dev/null
route -n add -net 111.88.144.0/20 "$GW" >/dev/null
route -n add -net 111.88.240.0/20 "$GW" >/dev/null
route -n add -net 128.140.168.0/21 "$GW" >/dev/null
route -n add -net 130.49.224.0/19 "$GW" >/dev/null
route -n add -net 130.193.32.0/19 "$GW" >/dev/null
route -n add -net 132.243.177.0/24 "$GW" >/dev/null
route -n add -net 136.234.78.64/32 "$GW" >/dev/null
route -n add -net 138.16.192.0/20 "$GW" >/dev/null
route -n add -net 138.16.240.0/20 "$GW" >/dev/null
route -n add -net 141.8.128.0/18 "$GW" >/dev/null
route -n add -net 146.185.208.0/22 "$GW" >/dev/null
route -n add -net 146.185.240.0/22 "$GW" >/dev/null
route -n add -net 151.236.65.0/24 "$GW" >/dev/null
route -n add -net 151.236.69.0/24 "$GW" >/dev/null
route -n add -net 151.236.71.0/24 "$GW" >/dev/null
route -n add -net 151.236.72.0/24 "$GW" >/dev/null
route -n add -net 151.236.80.0/23 "$GW" >/dev/null
route -n add -net 151.236.89.0/24 "$GW" >/dev/null
route -n add -net 151.236.91.0/24 "$GW" >/dev/null
route -n add -net 151.236.110.0/24 "$GW" >/dev/null
route -n add -net 151.236.112.0/24 "$GW" >/dev/null
route -n add -net 151.236.115.0/24 "$GW" >/dev/null
route -n add -net 151.236.117.0/24 "$GW" >/dev/null
route -n add -net 151.236.118.0/24 "$GW" >/dev/null
route -n add -net 153.51.32.0/19 "$GW" >/dev/null
route -n add -net 153.51.96.0/19 "$GW" >/dev/null
route -n add -net 153.51.160.0/19 "$GW" >/dev/null
route -n add -net 154.86.123.0/24 "$GW" >/dev/null
route -n add -net 154.90.70.0/23 "$GW" >/dev/null
route -n add -net 154.200.0.0/24 "$GW" >/dev/null
route -n add -net 155.212.192.0/20 "$GW" >/dev/null
route -n add -net 155.212.234.0/23 "$GW" >/dev/null
route -n add -net 158.160.0.0/16 "$GW" >/dev/null
route -n add -net 160.5.208.0/20 "$GW" >/dev/null
route -n add -net 161.104.104.0/21 "$GW" >/dev/null
route -n add -net 168.113.128.0/20 "$GW" >/dev/null
route -n add -net 168.113.248.0/24 "$GW" >/dev/null
route -n add -net 176.57.65.88/32 "$GW" >/dev/null
route -n add -net 176.57.65.177/32 "$GW" >/dev/null
route -n add -net 176.57.67.55/32 "$GW" >/dev/null
route -n add -net 176.57.67.92/32 "$GW" >/dev/null
route -n add -net 176.101.88.0/24 "$GW" >/dev/null
route -n add -net 176.101.90.0/24 "$GW" >/dev/null
route -n add -net 176.109.78.10/32 "$GW" >/dev/null
route -n add -net 176.109.83.89/32 "$GW" >/dev/null
route -n add -net 176.109.93.8/32 "$GW" >/dev/null
route -n add -net 176.109.93.26/32 "$GW" >/dev/null
route -n add -net 176.109.112.0/23 "$GW" >/dev/null
route -n add -net 176.112.168.0/21 "$GW" >/dev/null
route -n add -net 176.114.120.0/21 "$GW" >/dev/null
route -n add -net 176.119.1.96/32 "$GW" >/dev/null
route -n add -net 178.18.217.0/24 "$GW" >/dev/null
route -n add -net 178.18.218.0/23 "$GW" >/dev/null
route -n add -net 178.18.220.0/22 "$GW" >/dev/null
route -n add -net 178.22.88.0/21 "$GW" >/dev/null
route -n add -net 178.130.128.0/23 "$GW" >/dev/null
route -n add -net 178.154.128.0/17 "$GW" >/dev/null
route -n add -net 178.170.197.49/32 "$GW" >/dev/null
route -n add -net 178.176.128.128/32 "$GW" >/dev/null
route -n add -net 178.176.128.200/32 "$GW" >/dev/null
route -n add -net 178.176.128.208/32 "$GW" >/dev/null
route -n add -net 178.177.13.147/32 "$GW" >/dev/null
route -n add -net 178.177.13.149/32 "$GW" >/dev/null
route -n add -net 178.177.13.151/32 "$GW" >/dev/null
route -n add -net 178.177.13.166/32 "$GW" >/dev/null
route -n add -net 178.177.13.176/32 "$GW" >/dev/null
route -n add -net 178.177.13.215/32 "$GW" >/dev/null
route -n add -net 178.178.127.20/32 "$GW" >/dev/null
route -n add -net 178.178.198.10/32 "$GW" >/dev/null
route -n add -net 178.208.149.0/24 "$GW" >/dev/null
route -n add -net 178.213.78.0/24 "$GW" >/dev/null
route -n add -net 178.237.16.0/20 "$GW" >/dev/null
route -n add -net 178.248.232.0/21 "$GW" >/dev/null
route -n add -net 185.5.136.0/22 "$GW" >/dev/null
route -n add -net 185.6.47.14/31 "$GW" >/dev/null
route -n add -net 185.16.148.0/22 "$GW" >/dev/null
route -n add -net 185.16.244.0/22 "$GW" >/dev/null
route -n add -net 185.17.9.131/32 "$GW" >/dev/null
route -n add -net 185.17.9.134/32 "$GW" >/dev/null
route -n add -net 185.17.9.144/32 "$GW" >/dev/null
route -n add -net 185.17.9.146/31 "$GW" >/dev/null
route -n add -net 185.17.9.153/32 "$GW" >/dev/null
route -n add -net 185.17.9.161/32 "$GW" >/dev/null
route -n add -net 185.29.130.0/24 "$GW" >/dev/null
route -n add -net 185.31.113.0/24 "$GW" >/dev/null
route -n add -net 185.32.187.0/24 "$GW" >/dev/null
route -n add -net 185.32.248.0/22 "$GW" >/dev/null
route -n add -net 185.40.155.13/32 "$GW" >/dev/null
route -n add -net 185.62.100.0/24 "$GW" >/dev/null
route -n add -net 185.62.200.0/23 "$GW" >/dev/null
route -n add -net 185.62.202.0/24 "$GW" >/dev/null
route -n add -net 185.65.148.0/22 "$GW" >/dev/null
route -n add -net 185.71.64.169/32 "$GW" >/dev/null
route -n add -net 185.71.64.199/32 "$GW" >/dev/null
route -n add -net 185.71.67.5/32 "$GW" >/dev/null
route -n add -net 185.71.67.56/32 "$GW" >/dev/null
route -n add -net 185.71.67.65/32 "$GW" >/dev/null
route -n add -net 185.71.67.88/32 "$GW" >/dev/null
route -n add -net 185.71.67.109/32 "$GW" >/dev/null
route -n add -net 185.71.67.111/32 "$GW" >/dev/null
route -n add -net 185.71.67.120/32 "$GW" >/dev/null
route -n add -net 185.71.76.0/22 "$GW" >/dev/null
route -n add -net 185.73.192.0/22 "$GW" >/dev/null
route -n add -net 185.86.144.0/22 "$GW" >/dev/null
route -n add -net 185.89.12.0/24 "$GW" >/dev/null
route -n add -net 185.89.14.0/23 "$GW" >/dev/null
route -n add -net 185.94.109.0/24 "$GW" >/dev/null
route -n add -net 185.100.104.0/22 "$GW" >/dev/null
route -n add -net 185.112.250.0/24 "$GW" >/dev/null
route -n add -net 185.129.100.112/31 "$GW" >/dev/null
route -n add -net 185.130.112.0/22 "$GW" >/dev/null
route -n add -net 185.131.68.0/22 "$GW" >/dev/null
route -n add -net 185.138.252.0/22 "$GW" >/dev/null
route -n add -net 185.141.224.0/24 "$GW" >/dev/null
route -n add -net 185.154.124.0/24 "$GW" >/dev/null
route -n add -net 185.157.96.0/22 "$GW" >/dev/null
route -n add -net 185.163.159.86/32 "$GW" >/dev/null
route -n add -net 185.163.159.88/32 "$GW" >/dev/null
route -n add -net 185.163.159.137/32 "$GW" >/dev/null
route -n add -net 185.163.159.146/32 "$GW" >/dev/null
route -n add -net 185.163.159.154/32 "$GW" >/dev/null
route -n add -net 185.163.159.160/32 "$GW" >/dev/null
route -n add -net 185.163.159.218/32 "$GW" >/dev/null
route -n add -net 185.169.155.0/24 "$GW" >/dev/null
route -n add -net 185.170.0.0/22 "$GW" >/dev/null
route -n add -net 185.173.0.0/22 "$GW" >/dev/null
route -n add -net 185.174.128.0/22 "$GW" >/dev/null
route -n add -net 185.178.208.7/32 "$GW" >/dev/null
route -n add -net 185.178.210.133/32 "$GW" >/dev/null
route -n add -net 185.179.144.0/22 "$GW" >/dev/null
route -n add -net 185.180.200.0/22 "$GW" >/dev/null
route -n add -net 185.183.174.0/23 "$GW" >/dev/null
route -n add -net 185.185.148.0/22 "$GW" >/dev/null
route -n add -net 185.187.63.0/24 "$GW" >/dev/null
route -n add -net 185.194.32.239/32 "$GW" >/dev/null
route -n add -net 185.206.164.0/22 "$GW" >/dev/null
route -n add -net 185.209.85.222/32 "$GW" >/dev/null
route -n add -net 185.211.244.47/32 "$GW" >/dev/null
route -n add -net 185.214.76.146/32 "$GW" >/dev/null
route -n add -net 185.215.4.10/32 "$GW" >/dev/null
route -n add -net 185.215.4.40/32 "$GW" >/dev/null
route -n add -net 185.215.4.45/32 "$GW" >/dev/null
route -n add -net 185.226.52.0/22 "$GW" >/dev/null
route -n add -net 185.241.192.0/22 "$GW" >/dev/null
route -n add -net 185.243.86.2/32 "$GW" >/dev/null
route -n add -net 185.243.86.7/32 "$GW" >/dev/null
route -n add -net 188.72.103.0/24 "$GW" >/dev/null
route -n add -net 188.72.104.0/23 "$GW" >/dev/null
route -n add -net 188.72.110.0/23 "$GW" >/dev/null
route -n add -net 188.72.112.0/23 "$GW" >/dev/null
route -n add -net 188.93.56.0/21 "$GW" >/dev/null
route -n add -net 188.130.244.0/23 "$GW" >/dev/null
route -n add -net 188.162.60.204/32 "$GW" >/dev/null
route -n add -net 188.162.60.210/31 "$GW" >/dev/null
route -n add -net 188.162.60.226/32 "$GW" >/dev/null
route -n add -net 188.254.86.133/32 "$GW" >/dev/null
route -n add -net 191.44.34.0/23 "$GW" >/dev/null
route -n add -net 193.0.185.0/24 "$GW" >/dev/null
route -n add -net 193.17.93.93/32 "$GW" >/dev/null
route -n add -net 193.17.93.194/31 "$GW" >/dev/null
route -n add -net 193.19.100.31/32 "$GW" >/dev/null
route -n add -net 193.27.224.0/23 "$GW" >/dev/null
route -n add -net 193.28.44.0/24 "$GW" >/dev/null
route -n add -net 193.32.216.0/22 "$GW" >/dev/null
route -n add -net 193.104.70.0/24 "$GW" >/dev/null
route -n add -net 193.104.207.0/24 "$GW" >/dev/null
route -n add -net 193.138.148.52/32 "$GW" >/dev/null
route -n add -net 193.143.119.0/24 "$GW" >/dev/null
route -n add -net 193.162.30.0/24 "$GW" >/dev/null
route -n add -net 193.164.146.0/24 "$GW" >/dev/null
route -n add -net 193.200.10.0/24 "$GW" >/dev/null
route -n add -net 193.203.40.0/22 "$GW" >/dev/null
route -n add -net 193.232.104.0/24 "$GW" >/dev/null
route -n add -net 193.232.108.0/24 "$GW" >/dev/null
route -n add -net 193.233.63.27/32 "$GW" >/dev/null
route -n add -net 193.238.119.0/24 "$GW" >/dev/null
route -n add -net 193.238.176.80/32 "$GW" >/dev/null
route -n add -net 193.238.177.80/32 "$GW" >/dev/null
route -n add -net 194.0.219.107/32 "$GW" >/dev/null
route -n add -net 194.1.214.0/24 "$GW" >/dev/null
route -n add -net 194.8.224.0/23 "$GW" >/dev/null
route -n add -net 194.9.208.0/22 "$GW" >/dev/null
route -n add -net 194.54.12.0/22 "$GW" >/dev/null
route -n add -net 194.54.148.15/32 "$GW" >/dev/null
route -n add -net 194.54.148.77/32 "$GW" >/dev/null
route -n add -net 194.54.148.189/32 "$GW" >/dev/null
route -n add -net 194.85.30.210/32 "$GW" >/dev/null
route -n add -net 194.85.103.0/24 "$GW" >/dev/null
route -n add -net 194.85.222.0/24 "$GW" >/dev/null
route -n add -net 194.87.248.43/32 "$GW" >/dev/null
route -n add -net 194.145.158.0/24 "$GW" >/dev/null
route -n add -net 194.156.120.0/23 "$GW" >/dev/null
route -n add -net 194.176.96.0/24 "$GW" >/dev/null
route -n add -net 194.186.63.0/24 "$GW" >/dev/null
route -n add -net 194.190.0.0/24 "$GW" >/dev/null
route -n add -net 194.190.12.0/24 "$GW" >/dev/null
route -n add -net 194.190.144.0/24 "$GW" >/dev/null
route -n add -net 194.226.55.0/24 "$GW" >/dev/null
route -n add -net 194.226.80.0/20 "$GW" >/dev/null
route -n add -net 194.226.116.0/22 "$GW" >/dev/null
route -n add -net 194.247.51.0/24 "$GW" >/dev/null
route -n add -net 195.19.94.77/32 "$GW" >/dev/null
route -n add -net 195.19.96.198/32 "$GW" >/dev/null
route -n add -net 195.34.20.0/23 "$GW" >/dev/null
route -n add -net 195.42.96.0/23 "$GW" >/dev/null
route -n add -net 195.43.90.0/23 "$GW" >/dev/null
route -n add -net 195.43.144.0/24 "$GW" >/dev/null
route -n add -net 195.64.209.0/24 "$GW" >/dev/null
route -n add -net 195.161.52.0/23 "$GW" >/dev/null
route -n add -net 195.178.108.236/32 "$GW" >/dev/null
route -n add -net 195.182.28.0/24 "$GW" >/dev/null
route -n add -net 195.191.76.0/23 "$GW" >/dev/null
route -n add -net 195.200.209.0/24 "$GW" >/dev/null
route -n add -net 195.208.65.0/24 "$GW" >/dev/null
route -n add -net 195.208.66.0/24 "$GW" >/dev/null
route -n add -net 195.208.109.0/24 "$GW" >/dev/null
route -n add -net 195.208.187.25/32 "$GW" >/dev/null
route -n add -net 195.208.187.27/32 "$GW" >/dev/null
route -n add -net 195.208.223.0/24 "$GW" >/dev/null
route -n add -net 195.209.66.0/23 "$GW" >/dev/null
route -n add -net 195.209.80.0/23 "$GW" >/dev/null
route -n add -net 195.209.82.0/24 "$GW" >/dev/null
route -n add -net 195.209.88.0/24 "$GW" >/dev/null
route -n add -net 195.209.90.0/24 "$GW" >/dev/null
route -n add -net 195.209.134.0/24 "$GW" >/dev/null
route -n add -net 195.209.181.0/24 "$GW" >/dev/null
route -n add -net 195.209.198.0/23 "$GW" >/dev/null
route -n add -net 195.211.20.0/22 "$GW" >/dev/null
route -n add -net 195.216.153.0/24 "$GW" >/dev/null
route -n add -net 195.218.190.0/23 "$GW" >/dev/null
route -n add -net 195.225.38.0/23 "$GW" >/dev/null
route -n add -net 195.238.72.0/23 "$GW" >/dev/null
route -n add -net 195.242.82.0/23 "$GW" >/dev/null
route -n add -net 195.246.246.0/24 "$GW" >/dev/null
route -n add -net 195.248.69.0/24 "$GW" >/dev/null
route -n add -net 212.11.128.0/22 "$GW" >/dev/null
route -n add -net 212.11.138.0/23 "$GW" >/dev/null
route -n add -net 212.11.141.0/24 "$GW" >/dev/null
route -n add -net 212.11.143.0/24 "$GW" >/dev/null
route -n add -net 212.11.144.0/23 "$GW" >/dev/null
route -n add -net 212.11.146.0/24 "$GW" >/dev/null
route -n add -net 212.11.148.0/22 "$GW" >/dev/null
route -n add -net 212.11.152.0/21 "$GW" >/dev/null
route -n add -net 212.20.1.22/32 "$GW" >/dev/null
route -n add -net 212.20.1.178/32 "$GW" >/dev/null
route -n add -net 212.20.1.254/32 "$GW" >/dev/null
route -n add -net 212.30.186.82/32 "$GW" >/dev/null
route -n add -net 212.30.186.98/32 "$GW" >/dev/null
route -n add -net 212.30.191.143/32 "$GW" >/dev/null
route -n add -net 212.45.30.0/24 "$GW" >/dev/null
route -n add -net 212.111.84.0/22 "$GW" >/dev/null
route -n add -net 212.164.138.120/29 "$GW" >/dev/null
route -n add -net 212.164.138.128/30 "$GW" >/dev/null
route -n add -net 212.164.140.44/32 "$GW" >/dev/null
route -n add -net 212.164.140.54/32 "$GW" >/dev/null
route -n add -net 212.164.140.129/32 "$GW" >/dev/null
route -n add -net 212.164.140.151/32 "$GW" >/dev/null
route -n add -net 212.164.140.153/32 "$GW" >/dev/null
route -n add -net 212.164.140.155/32 "$GW" >/dev/null
route -n add -net 212.164.140.157/32 "$GW" >/dev/null
route -n add -net 212.164.140.159/32 "$GW" >/dev/null
route -n add -net 212.164.140.170/32 "$GW" >/dev/null
route -n add -net 212.164.140.180/32 "$GW" >/dev/null
route -n add -net 212.192.156.40/32 "$GW" >/dev/null
route -n add -net 212.193.152.0/23 "$GW" >/dev/null
route -n add -net 212.193.155.0/24 "$GW" >/dev/null
route -n add -net 212.193.156.0/23 "$GW" >/dev/null
route -n add -net 212.233.72.0/21 "$GW" >/dev/null
route -n add -net 212.233.80.0/22 "$GW" >/dev/null
route -n add -net 212.233.88.0/21 "$GW" >/dev/null
route -n add -net 212.233.96.0/22 "$GW" >/dev/null
route -n add -net 212.233.120.0/22 "$GW" >/dev/null
route -n add -net 213.24.64.140/32 "$GW" >/dev/null
route -n add -net 213.24.64.156/32 "$GW" >/dev/null
route -n add -net 213.24.64.178/32 "$GW" >/dev/null
route -n add -net 213.24.64.181/32 "$GW" >/dev/null
route -n add -net 213.24.64.183/32 "$GW" >/dev/null
route -n add -net 213.59.197.5/32 "$GW" >/dev/null
route -n add -net 213.59.197.6/31 "$GW" >/dev/null
route -n add -net 213.59.197.65/32 "$GW" >/dev/null
route -n add -net 213.59.253.6/31 "$GW" >/dev/null
route -n add -net 213.59.253.8/32 "$GW" >/dev/null
route -n add -net 213.59.253.21/32 "$GW" >/dev/null
route -n add -net 213.59.253.40/32 "$GW" >/dev/null
route -n add -net 213.59.254.6/31 "$GW" >/dev/null
route -n add -net 213.59.254.8/32 "$GW" >/dev/null
route -n add -net 213.59.254.21/32 "$GW" >/dev/null
route -n add -net 213.59.254.47/32 "$GW" >/dev/null
route -n add -net 213.87.44.13/32 "$GW" >/dev/null
route -n add -net 213.87.44.25/32 "$GW" >/dev/null
route -n add -net 213.87.44.72/32 "$GW" >/dev/null
route -n add -net 213.87.44.132/32 "$GW" >/dev/null
route -n add -net 213.87.44.140/32 "$GW" >/dev/null
route -n add -net 213.87.44.179/32 "$GW" >/dev/null
route -n add -net 213.87.44.200/32 "$GW" >/dev/null
route -n add -net 213.87.44.250/32 "$GW" >/dev/null
route -n add -net 213.87.45.96/32 "$GW" >/dev/null
route -n add -net 213.87.45.211/32 "$GW" >/dev/null
route -n add -net 213.87.45.235/32 "$GW" >/dev/null
route -n add -net 213.87.46.207/32 "$GW" >/dev/null
route -n add -net 213.87.47.5/32 "$GW" >/dev/null
route -n add -net 213.87.47.23/32 "$GW" >/dev/null
route -n add -net 213.87.47.32/32 "$GW" >/dev/null
route -n add -net 213.87.47.44/32 "$GW" >/dev/null
route -n add -net 213.87.47.46/32 "$GW" >/dev/null
route -n add -net 213.87.47.70/31 "$GW" >/dev/null
route -n add -net 213.87.47.106/32 "$GW" >/dev/null
route -n add -net 213.87.47.118/32 "$GW" >/dev/null
route -n add -net 213.87.47.121/32 "$GW" >/dev/null
route -n add -net 213.87.47.184/32 "$GW" >/dev/null
route -n add -net 213.87.50.65/32 "$GW" >/dev/null
route -n add -net 213.87.50.76/32 "$GW" >/dev/null
route -n add -net 213.87.50.80/32 "$GW" >/dev/null
route -n add -net 213.87.50.101/32 "$GW" >/dev/null
route -n add -net 213.87.50.103/32 "$GW" >/dev/null
route -n add -net 213.130.80.0/21 "$GW" >/dev/null
route -n add -net 213.165.192.0/19 "$GW" >/dev/null
route -n add -net 213.172.3.0/24 "$GW" >/dev/null
route -n add -net 213.180.192.0/19 "$GW" >/dev/null
route -n add -net 213.184.155.0/24 "$GW" >/dev/null
route -n add -net 213.184.156.0/22 "$GW" >/dev/null
route -n add -net 213.219.212.0/22 "$GW" >/dev/null
route -n add -net 213.232.192.181/32 "$GW" >/dev/null
route -n add -net 213.248.110.64/26 "$GW" >/dev/null
route -n add -net 217.12.96.0/21 "$GW" >/dev/null
route -n add -net 217.12.104.0/23 "$GW" >/dev/null
route -n add -net 217.12.106.0/24 "$GW" >/dev/null
route -n add -net 217.12.108.0/24 "$GW" >/dev/null
route -n add -net 217.12.110.0/24 "$GW" >/dev/null
route -n add -net 217.14.19.0/24 "$GW" >/dev/null
route -n add -net 217.14.23.0/24 "$GW" >/dev/null
route -n add -net 217.14.48.0/20 "$GW" >/dev/null
route -n add -net 217.16.16.0/20 "$GW" >/dev/null
route -n add -net 217.20.144.0/20 "$GW" >/dev/null
route -n add -net 217.28.224.0/20 "$GW" >/dev/null
route -n add -net 217.66.146.28/32 "$GW" >/dev/null
route -n add -net 217.69.128.0/20 "$GW" >/dev/null
route -n add -net 217.73.112.0/22 "$GW" >/dev/null
route -n add -net 217.73.120.0/22 "$GW" >/dev/null
route -n add -net 217.73.125.0/24 "$GW" >/dev/null
route -n add -net 217.73.126.0/23 "$GW" >/dev/null
route -n add -net 217.77.104.136/32 "$GW" >/dev/null
route -n add -net 217.77.104.150/32 "$GW" >/dev/null
route -n add -net 217.107.108.114/32 "$GW" >/dev/null
route -n add -net 217.107.111.67/32 "$GW" >/dev/null
route -n add -net 217.118.84.32/32 "$GW" >/dev/null
route -n add -net 217.118.84.68/32 "$GW" >/dev/null
route -n add -net 217.118.84.189/32 "$GW" >/dev/null
route -n add -net 217.118.87.17/32 "$GW" >/dev/null
route -n add -net 217.118.87.21/32 "$GW" >/dev/null
route -n add -net 217.118.87.98/32 "$GW" >/dev/null
route -n add -net 217.118.87.119/32 "$GW" >/dev/null
route -n add -net 217.118.87.127/32 "$GW" >/dev/null
route -n add -net 217.174.188.0/22 "$GW" >/dev/null
route -n add -net 217.195.86.0/24 "$GW" >/dev/null
route -n add -net 217.198.14.0/23 "$GW" >/dev/null
route -n add -net 217.198.168.0/21 "$GW" >/dev/null
[ -n "$GW6" ] || exit 0
route -n add -inet6 -net 2001:67c:28bc::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a00:1148::/29 "$GW6" >/dev/null
route -n add -inet6 -net 2a00:46e0:2::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a00:4c00:3::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a00:ab00:610:1::1/128 "$GW6" >/dev/null
route -n add -inet6 -net 2a00:b4c0::/32 "$GW6" >/dev/null
route -n add -inet6 -net 2a00:bdc0::/33 "$GW6" >/dev/null
route -n add -inet6 -net 2a00:bdc0:8000::/34 "$GW6" >/dev/null
route -n add -inet6 -net 2a00:bdc0:c000::/35 "$GW6" >/dev/null
route -n add -inet6 -net 2a00:bdc0:e002::/47 "$GW6" >/dev/null
route -n add -inet6 -net 2a00:bdc0:e004::/47 "$GW6" >/dev/null
route -n add -inet6 -net 2a00:bdc0:e007::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a00:bdc0:f000::/36 "$GW6" >/dev/null
route -n add -inet6 -net 2a00:bdc1::/32 "$GW6" >/dev/null
route -n add -inet6 -net 2a00:bdc2::/31 "$GW6" >/dev/null
route -n add -inet6 -net 2a00:bdc4::/30 "$GW6" >/dev/null
route -n add -inet6 -net 2a02:2c::1/128 "$GW6" >/dev/null
route -n add -inet6 -net 2a02:6b8::/29 "$GW6" >/dev/null
route -n add -inet6 -net 2a02:5180::/32 "$GW6" >/dev/null
route -n add -inet6 -net 2a03:720::/32 "$GW6" >/dev/null
route -n add -inet6 -net 2a03:d000:2c02::128/128 "$GW6" >/dev/null
route -n add -inet6 -net 2a07:a600::/29 "$GW6" >/dev/null
route -n add -inet6 -net 2a0b:1447:20::/44 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3840:100::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3840:110::/47 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3840:1000::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3840:2000::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3840:2010::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3841:1000::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3841:1010::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3841:1020::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3841:1030::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1040::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1050::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1070::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1080::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1100::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1110::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1140::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1160::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1170::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1180::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1190::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1200::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1220::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1240::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1250::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1260::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1280::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1290::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1300::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1320::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1350::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1360::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3842:1370::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3843:3002::/47 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3843:3004::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3843:3009::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3843:3010::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3843:3017::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3843:3020::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3843:3026::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3843:3028::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3843:3030::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:3843:3034::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:d6c0::/31 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:d6c7:10::/47 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:d6c7:12::/48 "$GW6" >/dev/null
route -n add -inet6 -net 2a0d:d6c7:14::/47 "$GW6" >/dev/null
route -n add -inet6 -net 2a11:27c0::195/128 "$GW6" >/dev/null
route -n add -inet6 -net 2a11:27c0:10::182/128 "$GW6" >/dev/null
route -n add -inet6 -net 2a14:25c0::/32 "$GW6" >/dev/null
route -n add -inet6 -net 2a14:25c5::/32 "$GW6" >/dev/null
route -n add -inet6 -net 2a14:25c6::/31 "$GW6" >/dev/null
