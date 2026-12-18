#version 460

layout(location = 0) in vec3 iPos;
layout(location = 1) in vec3 iNorm;
layout(location = 2) in vec2 iTexcoord;

uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 normalVS;
out vec2 texcoord;

void main() {
    vec4 positionView = viewMatrix * vec4(iPos, 1.f);
    normalVS = normalize(mat3(viewMatrix) * iNorm);
    texcoord = iTexcoord;
    gl_Position = projectionMatrix * positionView;
}
