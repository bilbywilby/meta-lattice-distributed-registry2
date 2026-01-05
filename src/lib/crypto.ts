/**
 * Sentinel OS Cryptographic Core
 * Handles ECDSA P-256 key generation and privacy jittering.
 */
export async function generateSentinelIdentity() {
  const keyPair = await window.crypto.subtle.generateKey(
    {
      name: "ECDSA",
      namedCurve: "P-256",
    },
    true,
    ["sign", "verify"]
  );
  const exported = await window.crypto.subtle.exportKey("spki", keyPair.publicKey);
  const hashBuffer = await window.crypto.subtle.digest("SHA-256", exported);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  // 12-char Node ID derived from the public key hash
  const nodeId = `NODE_${hashHex.substring(0, 12).toUpperCase()}`;
  const spkiString = btoa(String.fromCharCode(...new Uint8Array(exported)));
  return {
    id: nodeId,
    publicKey: spkiString,
    createdAt: Date.now()
  };
}
export function jitterLocation(location: string): string {
  // Deterministic but obscured hash to simulate 500m privacy radius
  const salt = "SENTINEL_PRIVACY_SALT_2025";
  const input = `${location.toLowerCase().trim()}_${salt}`;
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return `LOC_${Math.abs(hash).toString(16).substring(0, 8).toUpperCase()}`;
}