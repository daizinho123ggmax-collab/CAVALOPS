using System.Collections;
using UnityEngine;
using UnityEngine.Networking;

namespace Cavalops.Network
{
    public class NetworkClient : MonoBehaviour
    {
        public string ServerBaseUrl = "http://127.0.0.1:4000";
        public string Token;

        public IEnumerator Login(string username, string password)
        {
            string json = JsonUtility.ToJson(new LoginRequest { username = username, password = password });
            using var req = new UnityWebRequest(ServerBaseUrl + "/api/auth/login", "POST");
            byte[] bodyRaw = System.Text.Encoding.UTF8.GetBytes(json);
            req.uploadHandler = new UploadHandlerRaw(bodyRaw);
            req.downloadHandler = new DownloadHandlerBuffer();
            req.SetRequestHeader("Content-Type", "application/json");
            yield return req.SendWebRequest();

            if (req.result == UnityWebRequest.Result.Success)
            {
                Debug.Log("Login OK: " + req.downloadHandler.text);
            }
            else
            {
                Debug.LogError("Login fail: " + req.downloadHandler.text);
            }
        }

        [System.Serializable]
        private class LoginRequest
        {
            public string username;
            public string password;
        }
    }
}
