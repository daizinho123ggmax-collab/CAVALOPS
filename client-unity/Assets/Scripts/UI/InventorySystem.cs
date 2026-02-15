using System.Collections.Generic;

namespace Cavalops.UI
{
    public class InventorySystem
    {
        private readonly Dictionary<string, int> _items = new Dictionary<string, int>();

        public void AddItem(string itemName, int amount = 1)
        {
            if (!_items.ContainsKey(itemName)) _items[itemName] = 0;
            _items[itemName] += amount;
        }

        public bool RemoveItem(string itemName, int amount = 1)
        {
            if (!_items.ContainsKey(itemName) || _items[itemName] < amount) return false;
            _items[itemName] -= amount;
            return true;
        }
    }
}
