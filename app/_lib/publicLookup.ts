import dns from "node:dns";
import { BlockList, type LookupFunction } from "node:net";

/** IPv4 ranges that are private, local or reserved. */
const PRIVATE_IPV4: [string, number][] = [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.0.2.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["198.51.100.0", 24],
  ["203.0.113.0", 24],
  ["224.0.0.0", 3],
];

const privateIpv4 = new BlockList();
for (const [address, prefix] of PRIVATE_IPV4) {
  privateIpv4.addSubnet(address, prefix);
}

// Only 2000::/3 is the public internet. A few parts of it can hide an IPv4
// address or are reserved, so those are refused too.
const globalIpv6 = new BlockList();
globalIpv6.addSubnet("2000::", 3, "ipv6");
const specialIpv6 = new BlockList();
specialIpv6.addSubnet("2001::", 23, "ipv6");
specialIpv6.addSubnet("2001:db8::", 32, "ipv6");
specialIpv6.addSubnet("2002::", 16, "ipv6");

function isPublicAddress({ address, family }: dns.LookupAddress) {
  if (family === 4) return !privateIpv4.check(address);
  return (
    globalIpv6.check(address, "ipv6") && !specialIpv6.check(address, "ipv6")
  );
}

/**
 * A DNS lookup that refuses private addresses. It is given to the socket, so
 * the address that is checked is always the one that is connected to.
 */
export const publicLookup: LookupFunction = (hostname, options, callback) => {
  dns.lookup(hostname, { ...options, all: true }, (error, addresses) => {
    if (error) return callback(error, "", 0);
    if (addresses.length === 0 || !addresses.every(isPublicAddress)) {
      return callback(new Error(`${hostname} is not a public host`), "", 0);
    }
    if (options.all) return callback(null, addresses);
    callback(null, addresses[0].address, addresses[0].family);
  });
};
