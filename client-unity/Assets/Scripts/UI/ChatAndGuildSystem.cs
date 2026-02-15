using UnityEngine;

namespace Cavalops.UI
{
    public class ChatAndGuildSystem : MonoBehaviour
    {
        public void SendGlobalMessage(string message)
        {
            Debug.Log("Global chat => " + message);
        }

        public void SendGuildMessage(string guildId, string message)
        {
            Debug.Log($"Guild {guildId} => {message}");
        }
    }
}
