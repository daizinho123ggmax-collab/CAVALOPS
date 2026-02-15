using UnityEngine;
using Cavalops.Player;

namespace Cavalops.Combat
{
    public class CombatController : MonoBehaviour
    {
        public PlayerStats Stats;

        public void AttackNpc(string npcId, string skill = null)
        {
            Debug.Log($"Attack NPC {npcId} with {(skill ?? "basic attack")}");
            // Integração real via socket em NetworkClient
        }

        public void ReceiveDamage(int amount)
        {
            Stats.HP -= amount;
            if (Stats.HP <= 0)
            {
                Debug.Log("Player defeated");
            }
        }
    }
}
