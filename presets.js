window.PRESETS={
"P01 Static Routing": {
"title": "P01 Static Routing",
"routers": [
{
"name": "R1",
"x": 20,
"y": 15,
"config": "hostname R1\ninterface serial 0/0\n ip address 192.168.12.1 255.255.255.0\n no shutdown\ninterface serial 0/1\n ip address 192.168.13.1 255.255.255.0\n no shutdown\ninterface fastethernet 0/1\n ip address 10.10.15.1 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.1.1.1 255.255.255.255\nip route 192.168.24.0 255.255.255.0 192.168.12.2\nip route 172.16.25.0 255.255.255.0 10.10.15.5\nip route 192.168.34.0 255.255.255.0 192.168.13.3\nip route 10.10.53.0 255.255.255.0 10.10.15.5\nip route 172.16.54.0 255.255.255.0 10.10.15.5\nip route 10.2.2.2 255.255.255.255 192.168.12.2\nip route 10.3.3.3 255.255.255.255 192.168.13.3\nip route 10.4.4.4 255.255.255.255 10.10.15.5\nip route 10.5.5.5 255.255.255.255 10.10.15.5"
},
{
"name": "R2",
"x": 80,
"y": 15,
"config": "hostname R2\ninterface serial 0/0\n ip address 192.168.12.2 255.255.255.0\n no shutdown\ninterface serial 0/1\n ip address 192.168.24.2 255.255.255.0\n no shutdown\ninterface fastethernet 0/0\n ip address 172.16.25.2 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.2.2.2 255.255.255.255\nip route 192.168.13.0 255.255.255.0 192.168.12.1\nip route 10.10.15.0 255.255.255.0 172.16.25.5\nip route 192.168.34.0 255.255.255.0 192.168.24.4\nip route 10.10.53.0 255.255.255.0 172.16.25.5\nip route 172.16.54.0 255.255.255.0 172.16.25.5\nip route 10.1.1.1 255.255.255.255 192.168.12.1\nip route 10.3.3.3 255.255.255.255 172.16.25.5\nip route 10.4.4.4 255.255.255.255 192.168.24.4\nip route 10.5.5.5 255.255.255.255 172.16.25.5"
},
{
"name": "R3",
"x": 20,
"y": 85,
"config": "hostname R3\ninterface serial 0/1\n ip address 192.168.13.3 255.255.255.0\n no shutdown\ninterface serial 0/0\n ip address 192.168.34.3 255.255.255.0\n no shutdown\ninterface fastethernet 1/0\n ip address 10.10.53.3 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.3.3.3 255.255.255.255\nip route 192.168.12.0 255.255.255.0 192.168.13.1\nip route 10.10.15.0 255.255.255.0 10.10.53.5\nip route 192.168.24.0 255.255.255.0 192.168.34.4\nip route 172.16.25.0 255.255.255.0 10.10.53.5\nip route 172.16.54.0 255.255.255.0 10.10.53.5\nip route 10.1.1.1 255.255.255.255 192.168.13.1\nip route 10.2.2.2 255.255.255.255 10.10.53.5\nip route 10.4.4.4 255.255.255.255 192.168.34.4\nip route 10.5.5.5 255.255.255.255 10.10.53.5"
},
{
"name": "R4",
"x": 80,
"y": 85,
"config": "hostname R4\ninterface serial 0/1\n ip address 192.168.24.4 255.255.255.0\n no shutdown\ninterface serial 0/0\n ip address 192.168.34.4 255.255.255.0\n no shutdown\ninterface fastethernet 2/0\n ip address 172.16.54.4 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.4.4.4 255.255.255.255\nip route 192.168.12.0 255.255.255.0 192.168.24.2\nip route 192.168.13.0 255.255.255.0 192.168.34.3\nip route 10.10.15.0 255.255.255.0 172.16.54.5\nip route 172.16.25.0 255.255.255.0 172.16.54.5\nip route 10.10.53.0 255.255.255.0 172.16.54.5\nip route 10.1.1.1 255.255.255.255 172.16.54.5\nip route 10.2.2.2 255.255.255.255 192.168.24.2\nip route 10.3.3.3 255.255.255.255 192.168.34.3\nip route 10.5.5.5 255.255.255.255 172.16.54.5"
},
{
"name": "R5",
"x": 50,
"y": 50,
"config": "hostname R5\ninterface fastethernet 0/1\n ip address 10.10.15.5 255.255.255.0\n no shutdown\ninterface fastethernet 0/0\n ip address 172.16.25.5 255.255.255.0\n no shutdown\ninterface fastethernet 1/0\n ip address 10.10.53.5 255.255.255.0\n no shutdown\ninterface fastethernet 2/0\n ip address 172.16.54.5 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.5.5.5 255.255.255.255\nip route 192.168.12.0 255.255.255.0 10.10.15.1\nip route 192.168.13.0 255.255.255.0 10.10.15.1\nip route 192.168.24.0 255.255.255.0 172.16.25.2\nip route 192.168.34.0 255.255.255.0 10.10.53.3\nip route 10.1.1.1 255.255.255.255 10.10.15.1\nip route 10.2.2.2 255.255.255.255 172.16.25.2\nip route 10.3.3.3 255.255.255.255 10.10.53.3\nip route 10.4.4.4 255.255.255.255 172.16.54.4"
}
],
"pcs": [],
"links": [
{
"a": "R1",
"pa": "s0/0",
"b": "R2",
"pb": "s0/0"
},
{
"a": "R1",
"pa": "s0/1",
"b": "R3",
"pb": "s0/1"
},
{
"a": "R1",
"pa": "f0/1",
"b": "R5",
"pb": "f0/1"
},
{
"a": "R2",
"pa": "s0/1",
"b": "R4",
"pb": "s0/1"
},
{
"a": "R2",
"pa": "f0/0",
"b": "R5",
"pb": "f0/0"
},
{
"a": "R3",
"pa": "s0/0",
"b": "R4",
"pb": "s0/0"
},
{
"a": "R3",
"pa": "f1/0",
"b": "R5",
"pb": "f1/0"
},
{
"a": "R4",
"pa": "f2/0",
"b": "R5",
"pb": "f2/0"
}
],
"verify": [
"show ip interface brief",
"show ip route static",
"ping 10.4.4.4 source 10.1.1.1"
]
},
"P02 RIP v1 and v2": {
"title": "P02 RIP v1 and v2",
"routers": [
{
"name": "R1",
"x": 20,
"y": 15,
"config": "hostname R1\ninterface serial 0/0\n ip address 192.168.12.1 255.255.255.0\n no shutdown\ninterface serial 0/1\n ip address 192.168.13.1 255.255.255.0\n no shutdown\ninterface fastethernet 0/1\n ip address 10.10.15.1 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.1.1.1 255.255.255.255\nrouter rip\n network 192.168.12.0\n network 192.168.13.0\n network 10.0.0.0\nrouter rip\n version 2\n no auto-summary"
},
{
"name": "R2",
"x": 80,
"y": 15,
"config": "hostname R2\ninterface serial 0/0\n ip address 192.168.12.2 255.255.255.0\n no shutdown\ninterface serial 0/1\n ip address 192.168.24.2 255.255.255.0\n no shutdown\ninterface fastethernet 0/0\n ip address 172.16.25.2 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.2.2.2 255.255.255.255\nrouter rip\n network 192.168.12.0\n network 192.168.24.0\n network 172.16.0.0\n network 10.0.0.0\nrouter rip\n version 2\n no auto-summary"
},
{
"name": "R3",
"x": 20,
"y": 85,
"config": "hostname R3\ninterface serial 0/1\n ip address 192.168.13.3 255.255.255.0\n no shutdown\ninterface serial 0/0\n ip address 192.168.34.3 255.255.255.0\n no shutdown\ninterface fastethernet 1/0\n ip address 10.10.53.3 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.3.3.3 255.255.255.255\nrouter rip\n network 192.168.13.0\n network 192.168.34.0\n network 10.0.0.0\nrouter rip\n version 2\n no auto-summary"
},
{
"name": "R4",
"x": 80,
"y": 85,
"config": "hostname R4\ninterface serial 0/1\n ip address 192.168.24.4 255.255.255.0\n no shutdown\ninterface serial 0/0\n ip address 192.168.34.4 255.255.255.0\n no shutdown\ninterface fastethernet 2/0\n ip address 172.16.54.4 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.4.4.4 255.255.255.255\nrouter rip\n network 192.168.24.0\n network 192.168.34.0\n network 172.16.0.0\n network 10.0.0.0\nrouter rip\n version 2\n no auto-summary"
},
{
"name": "R5",
"x": 50,
"y": 50,
"config": "hostname R5\ninterface fastethernet 0/1\n ip address 10.10.15.5 255.255.255.0\n no shutdown\ninterface fastethernet 0/0\n ip address 172.16.25.5 255.255.255.0\n no shutdown\ninterface fastethernet 1/0\n ip address 10.10.53.5 255.255.255.0\n no shutdown\ninterface fastethernet 2/0\n ip address 172.16.54.5 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.5.5.5 255.255.255.255\nrouter rip\n network 10.0.0.0\n network 172.16.0.0\nrouter rip\n version 2\n no auto-summary"
}
],
"pcs": [],
"links": [
{
"a": "R1",
"pa": "s0/0",
"b": "R2",
"pb": "s0/0"
},
{
"a": "R1",
"pa": "s0/1",
"b": "R3",
"pb": "s0/1"
},
{
"a": "R1",
"pa": "f0/1",
"b": "R5",
"pb": "f0/1"
},
{
"a": "R2",
"pa": "s0/1",
"b": "R4",
"pb": "s0/1"
},
{
"a": "R2",
"pa": "f0/0",
"b": "R5",
"pb": "f0/0"
},
{
"a": "R3",
"pa": "s0/0",
"b": "R4",
"pb": "s0/0"
},
{
"a": "R3",
"pa": "f1/0",
"b": "R5",
"pb": "f1/0"
},
{
"a": "R4",
"pa": "f2/0",
"b": "R5",
"pb": "f2/0"
}
],
"verify": [
"show ip route rip",
"show ip protocols",
"ping 10.4.4.4 source 10.1.1.1"
]
},
"P03 RIPng": {
"title": "P03 RIPng",
"routers": [
{
"name": "R1",
"x": 20,
"y": 15,
"config": "hostname R1\ninterface serial 0/0\n ip address 192.168.12.1 255.255.255.0\n no shutdown\ninterface serial 0/1\n ip address 192.168.13.1 255.255.255.0\n no shutdown\ninterface fastethernet 0/1\n ip address 10.10.15.1 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.1.1.1 255.255.255.255\nipv6 unicast-routing\ninterface s0/0\n ipv6 address 2001:DB8:12::1/64\n ipv6 rip RIPNG enable\n no shutdown\ninterface s0/1\n ipv6 address 2001:DB8:13::1/64\n ipv6 rip RIPNG enable\n no shutdown\ninterface f0/1\n ipv6 address 2001:DB8:15::1/64\n ipv6 rip RIPNG enable\n no shutdown\ninterface lo0\n ipv6 address 2001:DB8:1::1/128\n ipv6 rip RIPNG enable"
},
{
"name": "R2",
"x": 80,
"y": 15,
"config": "hostname R2\ninterface serial 0/0\n ip address 192.168.12.2 255.255.255.0\n no shutdown\ninterface serial 0/1\n ip address 192.168.24.2 255.255.255.0\n no shutdown\ninterface fastethernet 0/0\n ip address 172.16.25.2 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.2.2.2 255.255.255.255\nipv6 unicast-routing\ninterface s0/0\n ipv6 address 2001:DB8:12::2/64\n ipv6 rip RIPNG enable\n no shutdown\ninterface s0/1\n ipv6 address 2001:DB8:24::2/64\n ipv6 rip RIPNG enable\n no shutdown\ninterface f0/0\n ipv6 address 2001:DB8:25::2/64\n ipv6 rip RIPNG enable\n no shutdown\ninterface lo0\n ipv6 address 2001:DB8:2::2/128\n ipv6 rip RIPNG enable"
},
{
"name": "R3",
"x": 20,
"y": 85,
"config": "hostname R3\ninterface serial 0/1\n ip address 192.168.13.3 255.255.255.0\n no shutdown\ninterface serial 0/0\n ip address 192.168.34.3 255.255.255.0\n no shutdown\ninterface fastethernet 1/0\n ip address 10.10.53.3 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.3.3.3 255.255.255.255\nipv6 unicast-routing\ninterface s0/1\n ipv6 address 2001:DB8:13::3/64\n ipv6 rip RIPNG enable\n no shutdown\ninterface s0/0\n ipv6 address 2001:DB8:34::3/64\n ipv6 rip RIPNG enable\n no shutdown\ninterface f1/0\n ipv6 address 2001:DB8:53::3/64\n ipv6 rip RIPNG enable\n no shutdown\ninterface lo0\n ipv6 address 2001:DB8:3::3/128\n ipv6 rip RIPNG enable"
},
{
"name": "R4",
"x": 80,
"y": 85,
"config": "hostname R4\ninterface serial 0/1\n ip address 192.168.24.4 255.255.255.0\n no shutdown\ninterface serial 0/0\n ip address 192.168.34.4 255.255.255.0\n no shutdown\ninterface fastethernet 2/0\n ip address 172.16.54.4 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.4.4.4 255.255.255.255\nipv6 unicast-routing\ninterface s0/1\n ipv6 address 2001:DB8:24::4/64\n ipv6 rip RIPNG enable\n no shutdown\ninterface s0/0\n ipv6 address 2001:DB8:34::4/64\n ipv6 rip RIPNG enable\n no shutdown\ninterface f2/0\n ipv6 address 2001:DB8:54::4/64\n ipv6 rip RIPNG enable\n no shutdown\ninterface lo0\n ipv6 address 2001:DB8:4::4/128\n ipv6 rip RIPNG enable"
},
{
"name": "R5",
"x": 50,
"y": 50,
"config": "hostname R5\ninterface fastethernet 0/1\n ip address 10.10.15.5 255.255.255.0\n no shutdown\ninterface fastethernet 0/0\n ip address 172.16.25.5 255.255.255.0\n no shutdown\ninterface fastethernet 1/0\n ip address 10.10.53.5 255.255.255.0\n no shutdown\ninterface fastethernet 2/0\n ip address 172.16.54.5 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.5.5.5 255.255.255.255\nipv6 unicast-routing\ninterface f0/1\n ipv6 address 2001:DB8:15::5/64\n ipv6 rip RIPNG enable\n no shutdown\ninterface f0/0\n ipv6 address 2001:DB8:25::5/64\n ipv6 rip RIPNG enable\n no shutdown\ninterface f1/0\n ipv6 address 2001:DB8:53::5/64\n ipv6 rip RIPNG enable\n no shutdown\ninterface f2/0\n ipv6 address 2001:DB8:54::5/64\n ipv6 rip RIPNG enable\n no shutdown\ninterface lo0\n ipv6 address 2001:DB8:5::5/128\n ipv6 rip RIPNG enable"
}
],
"pcs": [],
"links": [
{
"a": "R1",
"pa": "s0/0",
"b": "R2",
"pb": "s0/0"
},
{
"a": "R1",
"pa": "s0/1",
"b": "R3",
"pb": "s0/1"
},
{
"a": "R1",
"pa": "f0/1",
"b": "R5",
"pb": "f0/1"
},
{
"a": "R2",
"pa": "s0/1",
"b": "R4",
"pb": "s0/1"
},
{
"a": "R2",
"pa": "f0/0",
"b": "R5",
"pb": "f0/0"
},
{
"a": "R3",
"pa": "s0/0",
"b": "R4",
"pb": "s0/0"
},
{
"a": "R3",
"pa": "f1/0",
"b": "R5",
"pb": "f1/0"
},
{
"a": "R4",
"pa": "f2/0",
"b": "R5",
"pb": "f2/0"
}
],
"verify": [
"show ipv6 interface brief",
"show ipv6 route rip",
"ping 2001:DB8:4::4"
]
},
"P04-05 OSPF": {
"title": "P04-05 OSPF",
"routers": [
{
"name": "R1",
"x": 20,
"y": 15,
"config": "hostname R1\ninterface serial 0/0\n ip address 192.168.12.1 255.255.255.0\n no shutdown\ninterface serial 0/1\n ip address 192.168.13.1 255.255.255.0\n no shutdown\ninterface fastethernet 0/1\n ip address 10.10.15.1 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.1.1.1 255.255.255.255\nrouter ospf 1\n router-id 10.1.1.1\n network 10.10.15.0 0.0.0.255 area 0\n network 10.1.1.1 0.0.0.0 area 0\n network 192.168.13.0 0.0.0.255 area 10\n area 10 stub"
},
{
"name": "R2",
"x": 80,
"y": 15,
"config": "hostname R2\ninterface serial 0/0\n ip address 192.168.12.2 255.255.255.0\n no shutdown\ninterface serial 0/1\n ip address 192.168.24.2 255.255.255.0\n no shutdown\ninterface fastethernet 0/0\n ip address 172.16.25.2 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.2.2.2 255.255.255.255\nrouter ospf 1\n router-id 10.2.2.2\n network 172.16.25.0 0.0.0.255 area 0\n network 10.2.2.2 0.0.0.0 area 0\n network 192.168.24.0 0.0.0.255 area 20\n area 20 virtual-link 10.4.4.4"
},
{
"name": "R3",
"x": 20,
"y": 85,
"config": "hostname R3\ninterface serial 0/1\n ip address 192.168.13.3 255.255.255.0\n no shutdown\ninterface serial 0/0\n ip address 192.168.34.3 255.255.255.0\n no shutdown\ninterface fastethernet 1/0\n ip address 10.10.53.3 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.3.3.3 255.255.255.255\nrouter ospf 1\n router-id 10.3.3.3\n network 192.168.13.0 0.0.0.255 area 10\n network 10.3.3.3 0.0.0.0 area 10\n area 10 stub"
},
{
"name": "R4",
"x": 80,
"y": 85,
"config": "hostname R4\ninterface serial 0/1\n ip address 192.168.24.4 255.255.255.0\n no shutdown\ninterface serial 0/0\n ip address 192.168.34.4 255.255.255.0\n no shutdown\ninterface fastethernet 2/0\n ip address 172.16.54.4 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.4.4.4 255.255.255.255\nrouter ospf 1\n router-id 10.4.4.4\n network 192.168.24.0 0.0.0.255 area 20\n network 10.4.4.4 0.0.0.0 area 30\n area 20 virtual-link 10.2.2.2"
},
{
"name": "R5",
"x": 50,
"y": 50,
"config": "hostname R5\ninterface fastethernet 0/1\n ip address 10.10.15.5 255.255.255.0\n no shutdown\ninterface fastethernet 0/0\n ip address 172.16.25.5 255.255.255.0\n no shutdown\ninterface fastethernet 1/0\n ip address 10.10.53.5 255.255.255.0\n no shutdown\ninterface fastethernet 2/0\n ip address 172.16.54.5 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.5.5.5 255.255.255.255\nrouter ospf 1\n router-id 10.5.5.5\n network 10.10.15.0 0.0.0.255 area 0\n network 172.16.25.0 0.0.0.255 area 0\n network 10.5.5.5 0.0.0.0 area 0"
}
],
"pcs": [],
"links": [
{
"a": "R1",
"pa": "s0/0",
"b": "R2",
"pb": "s0/0"
},
{
"a": "R1",
"pa": "s0/1",
"b": "R3",
"pb": "s0/1"
},
{
"a": "R1",
"pa": "f0/1",
"b": "R5",
"pb": "f0/1"
},
{
"a": "R2",
"pa": "s0/1",
"b": "R4",
"pb": "s0/1"
},
{
"a": "R2",
"pa": "f0/0",
"b": "R5",
"pb": "f0/0"
},
{
"a": "R3",
"pa": "s0/0",
"b": "R4",
"pb": "s0/0"
},
{
"a": "R3",
"pa": "f1/0",
"b": "R5",
"pb": "f1/0"
},
{
"a": "R4",
"pa": "f2/0",
"b": "R5",
"pb": "f2/0"
}
],
"verify": [
"show ip ospf neighbor",
"show ip ospf virtual-links (on R2/R4)",
"show ip route ospf (on R3: O*IA default)"
]
},
"P06-07 BGP": {
"title": "P06-07 BGP",
"routers": [
{
"name": "R1",
"x": 20,
"y": 15,
"config": "hostname R1\ninterface serial 0/0\n ip address 192.168.12.1 255.255.255.0\n no shutdown\ninterface serial 0/1\n ip address 192.168.13.1 255.255.255.0\n no shutdown\ninterface fastethernet 0/1\n ip address 10.10.15.1 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.1.1.1 255.255.255.255\nrouter bgp 65001\n neighbor 10.10.15.5 remote-as 65001\n neighbor 10.10.15.5 next-hop-self\n neighbor 192.168.12.2 remote-as 65002\n neighbor 192.168.13.3 remote-as 65003\n network 10.1.1.1 mask 255.255.255.255"
},
{
"name": "R2",
"x": 80,
"y": 15,
"config": "hostname R2\ninterface serial 0/0\n ip address 192.168.12.2 255.255.255.0\n no shutdown\ninterface serial 0/1\n ip address 192.168.24.2 255.255.255.0\n no shutdown\ninterface fastethernet 0/0\n ip address 172.16.25.2 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.2.2.2 255.255.255.255\nrouter bgp 65002\n neighbor 192.168.24.4 remote-as 65002\n neighbor 192.168.24.4 next-hop-self\n neighbor 192.168.12.1 remote-as 65001\n neighbor 172.16.25.5 remote-as 65001\n network 10.2.2.2 mask 255.255.255.255\nroute-map MED200 permit 10\n set metric 200\nroute-map PREPEND permit 10\n set as-path prepend 65002 65002 65002\nrouter bgp 65002\n neighbor 172.16.25.5 route-map MED200 out\n neighbor 192.168.12.1 route-map PREPEND out"
},
{
"name": "R3",
"x": 20,
"y": 85,
"config": "hostname R3\ninterface serial 0/1\n ip address 192.168.13.3 255.255.255.0\n no shutdown\ninterface serial 0/0\n ip address 192.168.34.3 255.255.255.0\n no shutdown\ninterface fastethernet 1/0\n ip address 10.10.53.3 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.3.3.3 255.255.255.255\nrouter bgp 65003\n neighbor 192.168.13.1 remote-as 65001\n neighbor 10.10.53.5 remote-as 65001\n neighbor 192.168.34.4 remote-as 65002\n network 10.3.3.3 mask 255.255.255.255"
},
{
"name": "R4",
"x": 80,
"y": 85,
"config": "hostname R4\ninterface serial 0/1\n ip address 192.168.24.4 255.255.255.0\n no shutdown\ninterface serial 0/0\n ip address 192.168.34.4 255.255.255.0\n no shutdown\ninterface fastethernet 2/0\n ip address 172.16.54.4 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.4.4.4 255.255.255.255\nrouter bgp 65002\n neighbor 192.168.24.2 remote-as 65002\n neighbor 192.168.24.2 next-hop-self\n neighbor 172.16.54.5 remote-as 65001\n neighbor 192.168.34.3 remote-as 65003\n network 10.4.4.4 mask 255.255.255.255\nroute-map MED50 permit 10\n set metric 50\nrouter bgp 65002\n neighbor 172.16.54.5 route-map MED50 out"
},
{
"name": "R5",
"x": 50,
"y": 50,
"config": "hostname R5\ninterface fastethernet 0/1\n ip address 10.10.15.5 255.255.255.0\n no shutdown\ninterface fastethernet 0/0\n ip address 172.16.25.5 255.255.255.0\n no shutdown\ninterface fastethernet 1/0\n ip address 10.10.53.5 255.255.255.0\n no shutdown\ninterface fastethernet 2/0\n ip address 172.16.54.5 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.5.5.5 255.255.255.255\nrouter bgp 65001\n neighbor 10.10.15.1 remote-as 65001\n neighbor 10.10.15.1 next-hop-self\n neighbor 172.16.25.2 remote-as 65002\n neighbor 10.10.53.3 remote-as 65003\n neighbor 172.16.54.4 remote-as 65002\n network 10.5.5.5 mask 255.255.255.255\nroute-map LP200 permit 10\n set local-preference 200\nrouter bgp 65001\n neighbor 172.16.25.2 route-map LP200 in"
}
],
"pcs": [],
"links": [
{
"a": "R1",
"pa": "s0/0",
"b": "R2",
"pb": "s0/0"
},
{
"a": "R1",
"pa": "s0/1",
"b": "R3",
"pb": "s0/1"
},
{
"a": "R1",
"pa": "f0/1",
"b": "R5",
"pb": "f0/1"
},
{
"a": "R2",
"pa": "s0/1",
"b": "R4",
"pb": "s0/1"
},
{
"a": "R2",
"pa": "f0/0",
"b": "R5",
"pb": "f0/0"
},
{
"a": "R3",
"pa": "s0/0",
"b": "R4",
"pb": "s0/0"
},
{
"a": "R3",
"pa": "f1/0",
"b": "R5",
"pb": "f1/0"
},
{
"a": "R4",
"pa": "f2/0",
"b": "R5",
"pb": "f2/0"
}
],
"verify": [
"show ip bgp summary",
"show ip bgp",
"show ip bgp 10.2.2.2 (on R5)",
"ping 10.4.4.4 source 10.1.1.1"
]
},
"P08 MPLS VPN": {
"title": "P08 MPLS VPN",
"routers": [
{
"name": "R1",
"x": 20,
"y": 15,
"config": "hostname R1\ninterface serial 0/0\n ip address 192.168.12.1 255.255.255.0\n no shutdown\ninterface serial 0/1\n ip address 192.168.13.1 255.255.255.0\n no shutdown\ninterface fastethernet 0/1\n ip address 10.10.15.1 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.1.1.1 255.255.255.255\nip cef\nmpls ldp router-id loopback0 force\nrouter ospf 1\n network 10.10.15.0 0.0.0.255 area 0\n network 10.1.1.1 0.0.0.0 area 0\ninterface f0/1\n mpls ip\nip vrf CUST-A\n rd 100:1\n route-target both 100:1\ninterface loopback 10\n ip vrf forwarding CUST-A\n ip address 192.168.1.1 255.255.255.0\nrouter bgp 65000\n neighbor 10.4.4.4 remote-as 65000\n neighbor 10.4.4.4 update-source loopback0\n address-family vpnv4\n  neighbor 10.4.4.4 activate\n  neighbor 10.4.4.4 send-community extended\n exit-address-family\n address-family ipv4 vrf CUST-A\n  redistribute connected\n exit-address-family"
},
{
"name": "R2",
"x": 80,
"y": 15,
"config": "hostname R2\ninterface serial 0/0\n ip address 192.168.12.2 255.255.255.0\n no shutdown\ninterface serial 0/1\n ip address 192.168.24.2 255.255.255.0\n no shutdown\ninterface fastethernet 0/0\n ip address 172.16.25.2 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.2.2.2 255.255.255.255"
},
{
"name": "R3",
"x": 20,
"y": 85,
"config": "hostname R3\ninterface serial 0/1\n ip address 192.168.13.3 255.255.255.0\n no shutdown\ninterface serial 0/0\n ip address 192.168.34.3 255.255.255.0\n no shutdown\ninterface fastethernet 1/0\n ip address 10.10.53.3 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.3.3.3 255.255.255.255"
},
{
"name": "R4",
"x": 80,
"y": 85,
"config": "hostname R4\ninterface serial 0/1\n ip address 192.168.24.4 255.255.255.0\n no shutdown\ninterface serial 0/0\n ip address 192.168.34.4 255.255.255.0\n no shutdown\ninterface fastethernet 2/0\n ip address 172.16.54.4 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.4.4.4 255.255.255.255\nip cef\nmpls ldp router-id loopback0 force\nrouter ospf 1\n network 172.16.54.0 0.0.0.255 area 0\n network 10.4.4.4 0.0.0.0 area 0\ninterface f2/0\n mpls ip\nip vrf CUST-A\n rd 100:1\n route-target both 100:1\ninterface loopback 10\n ip vrf forwarding CUST-A\n ip address 192.168.4.1 255.255.255.0\nrouter bgp 65000\n neighbor 10.1.1.1 remote-as 65000\n neighbor 10.1.1.1 update-source loopback0\n address-family vpnv4\n  neighbor 10.1.1.1 activate\n  neighbor 10.1.1.1 send-community extended\n exit-address-family\n address-family ipv4 vrf CUST-A\n  redistribute connected\n exit-address-family"
},
{
"name": "R5",
"x": 50,
"y": 50,
"config": "hostname R5\ninterface fastethernet 0/1\n ip address 10.10.15.5 255.255.255.0\n no shutdown\ninterface fastethernet 0/0\n ip address 172.16.25.5 255.255.255.0\n no shutdown\ninterface fastethernet 1/0\n ip address 10.10.53.5 255.255.255.0\n no shutdown\ninterface fastethernet 2/0\n ip address 172.16.54.5 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.5.5.5 255.255.255.255\nip cef\nmpls ldp router-id loopback0 force\nrouter ospf 1\n network 10.10.15.0 0.0.0.255 area 0\n network 172.16.54.0 0.0.0.255 area 0\n network 10.5.5.5 0.0.0.0 area 0\ninterface f0/1\n mpls ip\ninterface f2/0\n mpls ip"
}
],
"pcs": [],
"links": [
{
"a": "R1",
"pa": "s0/0",
"b": "R2",
"pb": "s0/0"
},
{
"a": "R1",
"pa": "s0/1",
"b": "R3",
"pb": "s0/1"
},
{
"a": "R1",
"pa": "f0/1",
"b": "R5",
"pb": "f0/1"
},
{
"a": "R2",
"pa": "s0/1",
"b": "R4",
"pb": "s0/1"
},
{
"a": "R2",
"pa": "f0/0",
"b": "R5",
"pb": "f0/0"
},
{
"a": "R3",
"pa": "s0/0",
"b": "R4",
"pb": "s0/0"
},
{
"a": "R3",
"pa": "f1/0",
"b": "R5",
"pb": "f1/0"
},
{
"a": "R4",
"pa": "f2/0",
"b": "R5",
"pb": "f2/0"
}
],
"verify": [
"show mpls ldp neighbor",
"show mpls forwarding-table",
"show ip bgp vpnv4 all",
"ping vrf CUST-A 192.168.4.1 source loopback 10 (on R1)"
]
},
"P09 IPsec VPN": {
"title": "P09 IPsec VPN",
"routers": [
{
"name": "R1",
"x": 20,
"y": 15,
"config": "hostname R1\ninterface serial 0/0\n ip address 192.168.12.1 255.255.255.0\n no shutdown\ninterface serial 0/1\n ip address 192.168.13.1 255.255.255.0\n no shutdown\ninterface fastethernet 0/1\n ip address 10.10.15.1 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.1.1.1 255.255.255.255\nrouter ospf 1\n network 0.0.0.0 255.255.255.255 area 0\ninterface loopback 10\n ip address 192.168.1.1 255.255.255.0\ncrypto isakmp policy 10\n encryption aes\n hash sha\n authentication pre-share\n group 2\ncrypto isakmp key cisco123 address 172.16.54.4\ncrypto ipsec transform-set TS esp-aes esp-sha-hmac\naccess-list 110 permit ip 192.168.1.0 0.0.0.255 192.168.4.0 0.0.0.255\ncrypto map CMAP 10 ipsec-isakmp\n set peer 172.16.54.4\n set transform-set TS\n match address 110\ninterface f0/1\n crypto map CMAP"
},
{
"name": "R2",
"x": 80,
"y": 15,
"config": "hostname R2\ninterface serial 0/0\n ip address 192.168.12.2 255.255.255.0\n no shutdown\ninterface serial 0/1\n ip address 192.168.24.2 255.255.255.0\n no shutdown\ninterface fastethernet 0/0\n ip address 172.16.25.2 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.2.2.2 255.255.255.255\nrouter ospf 1\n network 0.0.0.0 255.255.255.255 area 0"
},
{
"name": "R3",
"x": 20,
"y": 85,
"config": "hostname R3\ninterface serial 0/1\n ip address 192.168.13.3 255.255.255.0\n no shutdown\ninterface serial 0/0\n ip address 192.168.34.3 255.255.255.0\n no shutdown\ninterface fastethernet 1/0\n ip address 10.10.53.3 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.3.3.3 255.255.255.255\nrouter ospf 1\n network 0.0.0.0 255.255.255.255 area 0"
},
{
"name": "R4",
"x": 80,
"y": 85,
"config": "hostname R4\ninterface serial 0/1\n ip address 192.168.24.4 255.255.255.0\n no shutdown\ninterface serial 0/0\n ip address 192.168.34.4 255.255.255.0\n no shutdown\ninterface fastethernet 2/0\n ip address 172.16.54.4 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.4.4.4 255.255.255.255\nrouter ospf 1\n network 0.0.0.0 255.255.255.255 area 0\ninterface loopback 10\n ip address 192.168.4.1 255.255.255.0\ncrypto isakmp policy 10\n encryption aes\n hash sha\n authentication pre-share\n group 2\ncrypto isakmp key cisco123 address 10.10.15.1\ncrypto ipsec transform-set TS esp-aes esp-sha-hmac\naccess-list 110 permit ip 192.168.4.0 0.0.0.255 192.168.1.0 0.0.0.255\ncrypto map CMAP 10 ipsec-isakmp\n set peer 10.10.15.1\n set transform-set TS\n match address 110\ninterface f2/0\n crypto map CMAP"
},
{
"name": "R5",
"x": 50,
"y": 50,
"config": "hostname R5\ninterface fastethernet 0/1\n ip address 10.10.15.5 255.255.255.0\n no shutdown\ninterface fastethernet 0/0\n ip address 172.16.25.5 255.255.255.0\n no shutdown\ninterface fastethernet 1/0\n ip address 10.10.53.5 255.255.255.0\n no shutdown\ninterface fastethernet 2/0\n ip address 172.16.54.5 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.5.5.5 255.255.255.255\nrouter ospf 1\n network 0.0.0.0 255.255.255.255 area 0"
}
],
"pcs": [],
"links": [
{
"a": "R1",
"pa": "s0/0",
"b": "R2",
"pb": "s0/0"
},
{
"a": "R1",
"pa": "s0/1",
"b": "R3",
"pb": "s0/1"
},
{
"a": "R1",
"pa": "f0/1",
"b": "R5",
"pb": "f0/1"
},
{
"a": "R2",
"pa": "s0/1",
"b": "R4",
"pb": "s0/1"
},
{
"a": "R2",
"pa": "f0/0",
"b": "R5",
"pb": "f0/0"
},
{
"a": "R3",
"pa": "s0/0",
"b": "R4",
"pb": "s0/0"
},
{
"a": "R3",
"pa": "f1/0",
"b": "R5",
"pb": "f1/0"
},
{
"a": "R4",
"pa": "f2/0",
"b": "R5",
"pb": "f2/0"
}
],
"verify": [
"ping 192.168.4.1 source 192.168.1.1 (on R1, twice)",
"show crypto isakmp sa",
"show crypto ipsec sa"
]
},
"P10 NAT": {
"title": "P10 NAT",
"routers": [
{
"name": "R1",
"x": 20,
"y": 15,
"config": "hostname R1\ninterface serial 0/0\n ip address 192.168.12.1 255.255.255.0\n no shutdown\ninterface serial 0/1\n ip address 192.168.13.1 255.255.255.0\n no shutdown\ninterface fastethernet 0/1\n ip address 10.10.15.1 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.1.1.1 255.255.255.255\ninterface s0/0\n ip nat inside\ninterface f0/1\n ip nat outside\nip route 192.168.2.0 255.255.255.0 192.168.12.2\nip nat inside source static 192.168.12.2 10.10.15.100\nip nat pool R1_POOL 10.10.15.101 10.10.15.110 netmask 255.255.255.0\naccess-list 1 permit 192.168.2.0 0.0.0.255\nip nat inside source list 1 pool R1_POOL"
},
{
"name": "R2",
"x": 80,
"y": 15,
"config": "hostname R2\ninterface serial 0/0\n ip address 192.168.12.2 255.255.255.0\n no shutdown\ninterface serial 0/1\n ip address 192.168.24.2 255.255.255.0\n no shutdown\ninterface fastethernet 0/0\n ip address 172.16.25.2 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.2.2.2 255.255.255.255\ninterface loopback 10\n ip address 192.168.2.1 255.255.255.0\nip route 0.0.0.0 0.0.0.0 192.168.12.1"
},
{
"name": "R3",
"x": 20,
"y": 85,
"config": "hostname R3\ninterface serial 0/1\n ip address 192.168.13.3 255.255.255.0\n no shutdown\ninterface serial 0/0\n ip address 192.168.34.3 255.255.255.0\n no shutdown\ninterface fastethernet 1/0\n ip address 10.10.53.3 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.3.3.3 255.255.255.255"
},
{
"name": "R4",
"x": 80,
"y": 85,
"config": "hostname R4\ninterface serial 0/1\n ip address 192.168.24.4 255.255.255.0\n no shutdown\ninterface serial 0/0\n ip address 192.168.34.4 255.255.255.0\n no shutdown\ninterface fastethernet 2/0\n ip address 172.16.54.4 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.4.4.4 255.255.255.255"
},
{
"name": "R5",
"x": 50,
"y": 50,
"config": "hostname R5\ninterface fastethernet 0/1\n ip address 10.10.15.5 255.255.255.0\n no shutdown\ninterface fastethernet 0/0\n ip address 172.16.25.5 255.255.255.0\n no shutdown\ninterface fastethernet 1/0\n ip address 10.10.53.5 255.255.255.0\n no shutdown\ninterface fastethernet 2/0\n ip address 172.16.54.5 255.255.255.0\n no shutdown\ninterface loopback 0\n ip address 10.5.5.5 255.255.255.255"
}
],
"pcs": [],
"links": [
{
"a": "R1",
"pa": "s0/0",
"b": "R2",
"pb": "s0/0"
},
{
"a": "R1",
"pa": "s0/1",
"b": "R3",
"pb": "s0/1"
},
{
"a": "R1",
"pa": "f0/1",
"b": "R5",
"pb": "f0/1"
},
{
"a": "R2",
"pa": "s0/1",
"b": "R4",
"pb": "s0/1"
},
{
"a": "R2",
"pa": "f0/0",
"b": "R5",
"pb": "f0/0"
},
{
"a": "R3",
"pa": "s0/0",
"b": "R4",
"pb": "s0/0"
},
{
"a": "R3",
"pa": "f1/0",
"b": "R5",
"pb": "f1/0"
},
{
"a": "R4",
"pa": "f2/0",
"b": "R5",
"pb": "f2/0"
}
],
"verify": [
"(on R2) ping 10.10.15.5  and  ping 10.10.15.5 source 192.168.2.1",
"(on R1) show ip nat translations",
"show ip nat statistics"
]
}
};
