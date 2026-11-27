using System.Collections.Generic;
using UnityEngine;
using UnityEngine.XR;

namespace VivaMente
{
    /// <summary>Creates a stationary rig for seated use. It never moves the participant through the scene.</summary>
    internal static class SeatedExperience
    {
        internal static Camera CreateRig(float seatedHeight, Color background)
        {
            var rig = new GameObject("Origem sentada");
            rig.transform.position = new Vector3(0f, Mathf.Clamp(seatedHeight, .8f, 1.8f), 0f);
            var cameraObject = new GameObject("Main Camera", typeof(Camera), typeof(AudioListener));
            cameraObject.tag = "MainCamera";
            cameraObject.transform.SetParent(rig.transform, false);
            var camera = cameraObject.GetComponent<Camera>();
            camera.nearClipPlane = .05f;
            camera.clearFlags = CameraClearFlags.SolidColor;
            camera.backgroundColor = background;
            rig.AddComponent<GardenInput>().View = camera;

            var subsystems = new List<XRInputSubsystem>();
            SubsystemManager.GetSubsystems(subsystems);
            foreach (var subsystem in subsystems)
                subsystem.TrySetTrackingOriginMode(TrackingOriginModeFlags.Device);
            return camera;
        }

        internal static void AddSoftLight(float xRotation, float yRotation)
        {
            var light = new GameObject("Luz suave").AddComponent<Light>();
            light.type = LightType.Directional;
            light.transform.rotation = Quaternion.Euler(xRotation, yRotation, 0f);
            RenderSettings.ambientLight = Color.white * .7f;
        }
    }
}
