using UnityEngine;

namespace Cavalops.Network
{
    [CreateAssetMenu(fileName = "WorldConnectionSettings", menuName = "Cavalops/WorldConnectionSettings")]
    public class WorldConnectionSettings : ScriptableObject
    {
        public string LanServerIp = "192.168.0.10";
        public int Port = 4000;
        public string DedicatedServerHost = "mmorpg.example.com";

        public string BuildBaseUrl(bool online)
        {
            return online ? $"https://{DedicatedServerHost}:{Port}" : $"http://{LanServerIp}:{Port}";
        }
    }
}
