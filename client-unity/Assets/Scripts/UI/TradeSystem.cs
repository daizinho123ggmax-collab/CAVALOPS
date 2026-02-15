namespace Cavalops.UI
{
    public class TradeSystem
    {
        public bool CanTradeInSafeZone(string zone)
        {
            return zone == "cidade" || zone == "mercado";
        }
    }
}
