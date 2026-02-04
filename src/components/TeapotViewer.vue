<script setup lang="ts">
  import { ref, watch } from 'vue'
  import { TresCanvas } from '@tresjs/core'
  import { GLTFModel, OrbitControls } from '@tresjs/cientos'
  import * as THREE from 'three'
  
  // 当前颜色
  const color = ref('#8b4513')
  
  // 明确类型（可能为 null）
  const modelScene = ref<THREE.Group | null>(null)
  
  // 模型加载完成
  function onModelLoaded(gltf: { scene: THREE.Group }) {
    modelScene.value = gltf.scene
  
    modelScene.value.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh
        mesh.material = (mesh.material as THREE.Material).clone()
        ;(mesh.material as THREE.MeshStandardMaterial).color.set(color.value)
      }
    })
  }
  
  // 颜色变化时更新
  watch(color, (newColor) => {
    if (!modelScene.value) return
  
    modelScene.value.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh
        ;(mesh.material as THREE.MeshStandardMaterial).color.set(newColor)
      }
    })
  })
  </script>
  
  <template>
    <div class="page">
      <div class="panel">
        <label>
          选择茶壶颜色：
          <input type="color" v-model="color" />
        </label>
      </div>
  
      <TresCanvas clear-color="#f2f2f2">
        <TresAmbientLight :intensity="0.8" />
        <TresDirectionalLight :position="[5, 5, 5]" :intensity="1" />
  
        <OrbitControls />
  
        <GLTFModel
          path="/models/teapot.glb"
          @load="onModelLoaded"
        />
      </TresCanvas>
    </div>
  </template>
  
  <style scoped>
  .page {
    width: 100vw;
    height: 100vh;
    display: flex;
    flex-direction: column;
  }
  
  .panel {
    padding: 12px;
    background: #fff;
    border-bottom: 1px solid #ddd;
  }
  
  canvas {
    flex: 1;
  }
  </style>
  