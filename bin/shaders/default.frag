
#version 460

uniform sampler2D Texture;

in vec3 normalVS;
in vec2 texcoord;

out vec4 FragColor;


void main() {

    vec3 colorText = texture(Texture, texcoord).xyz;

    vec3 TextFlout = textureLod(Texture,texcoord,7).xyz;
    

    vec3 normal = normalize(normalVS);
    vec3 lightDir = normalize(vec3(0.0, 1.0, 1.0));

    float cosTheta = max(0.0, dot(normal, lightDir));

    vec3 color;

    if (cosTheta < 0.3) {
        color =  TextFlout * 0.1;
    }
    else if (cosTheta < 0.6) {
        color =  TextFlout * 0.5;
    }
    else {
        color = TextFlout * 1.0;
    }

    FragColor = vec4(color, 1.0);
}
