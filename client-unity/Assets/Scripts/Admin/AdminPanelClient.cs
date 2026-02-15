using UnityEngine;

namespace Cavalops.Admin
{
    public class AdminPanelClient : MonoBehaviour
    {
        public bool IsAdmin(string username)
        {
            return username == "hero";
        }

        public void OpenPanel(string username)
        {
            if (!IsAdmin(username))
            {
                Debug.LogError("Acesso negado ao painel admin.");
                return;
            }

            Debug.Log("Painel admin aberto.");
        }
    }
}
