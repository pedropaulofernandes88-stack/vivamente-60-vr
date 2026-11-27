using UnityEngine.SceneManagement;

namespace VivaMente
{
    internal static class ExperienceNavigation
    {
        internal const string GardenScene = "Jardim";
        internal const string VinylScene = "Vinil";

        internal static void Load(string sceneName)
        {
            if (SceneManager.GetActiveScene().name != sceneName)
                SceneManager.LoadScene(sceneName);
        }
    }
}
