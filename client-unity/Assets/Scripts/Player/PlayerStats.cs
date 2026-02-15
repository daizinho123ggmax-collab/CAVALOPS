using UnityEngine;

namespace Cavalops.Player
{
    public class PlayerStats : MonoBehaviour
    {
        public string Username;
        public PlayerClass ClassName;
        public int HP = 100;
        public int MP = 50;
        public int XP = 0;
        public int Level = 1;

        public void AddXp(int amount)
        {
            XP += amount;
            if (XP >= Level * 100)
            {
                Level++;
                HP += 10;
                MP += 5;
            }
        }
    }
}
