using System.Collections.Generic;
using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;

namespace VivaMente.Editor
{
    public static class CreateGarden
    {
        [MenuItem("VivaMente/Criar cenas Jardim e Vinil")]
        public static void CreateBoth()
        {
            if (!EditorSceneManager.SaveCurrentModifiedScenesIfUserWantsTo()) return;
            const string directory = "Assets/VivaMente/Scenes";
            Directory.CreateDirectory(directory);
            var paths = new[] { directory + "/Jardim.unity", directory + "/Vinil.unity" };
            for (int i = 0; i < paths.Length; i++)
            {
                // Do not overwrite hand-edited scenes when this command is repeated.
                if (File.Exists(paths[i])) continue;
                var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
                var root = new GameObject(i == 0 ? "Jardim da Memória" : "Sala de Vinil");
                if (i == 0) root.AddComponent<MemoryGarden>(); else root.AddComponent<VinylRoom>();
                EditorSceneManager.SaveScene(scene, paths[i]);
            }
            var scenes = new List<EditorBuildSettingsScene>(EditorBuildSettings.scenes);
            foreach (var path in paths)
            {
                var existing = scenes.Find(s => s.path == path);
                if (existing == null) scenes.Add(new EditorBuildSettingsScene(path, true));
                else existing.enabled = true;
            }
            EditorBuildSettings.scenes = scenes.ToArray();
            EditorSceneManager.OpenScene(paths[1]);
        }
    }
}
