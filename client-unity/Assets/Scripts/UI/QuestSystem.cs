using System.Collections.Generic;

namespace Cavalops.UI
{
    public class QuestSystem
    {
        public HashSet<int> CompletedQuests = new HashSet<int>();

        public void CompleteQuest(int questId)
        {
            CompletedQuests.Add(questId);
        }
    }
}
