using System.Collections.Generic;

namespace Cavalops.Player
{
    public enum PlayerClass { Guerreiro, Mago, Arqueiro }

    public static class PlayerClassData
    {
        public static Dictionary<PlayerClass, string[]> Skills = new Dictionary<PlayerClass, string[]>
        {
            { PlayerClass.Guerreiro, new [] { "Golpe Pesado", "Provocar" } },
            { PlayerClass.Mago, new [] { "Bola de Fogo", "Escudo Arcano" } },
            { PlayerClass.Arqueiro, new [] { "Tiro Preciso", "Chuva de Flechas" } }
        };
    }
}
