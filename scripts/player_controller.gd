extends CharacterBody3D

@export var move_speed: float = 7.0
@export var acceleration: float = 24.0
@export var team_color: Color = Color("#e9f1ff")

func _ready() -> void:
	var capsule := CapsuleMesh.new()
	capsule.radius = 0.42
	capsule.height = 1.8
	var mesh_instance := MeshInstance3D.new()
	mesh_instance.mesh = capsule
	var material := StandardMaterial3D.new()
	material.albedo_color = team_color
	mesh_instance.material_override = material
	mesh_instance.position.y = 0.9
	add_child(mesh_instance)

	var shape := CapsuleShape3D.new()
	shape.radius = 0.42
	shape.height = 1.8
	var collision := CollisionShape3D.new()
	collision.shape = shape
	collision.position.y = 0.9
	add_child(collision)

func _physics_process(delta: float) -> void:
	var direction := Vector3.ZERO
	if Input.is_key_pressed(KEY_A) or Input.is_key_pressed(KEY_LEFT):
		direction.x -= 1.0
	if Input.is_key_pressed(KEY_D) or Input.is_key_pressed(KEY_RIGHT):
		direction.x += 1.0
	if Input.is_key_pressed(KEY_W) or Input.is_key_pressed(KEY_UP):
		direction.z -= 1.0
	if Input.is_key_pressed(KEY_S) or Input.is_key_pressed(KEY_DOWN):
		direction.z += 1.0

	if Input.get_connected_joypads().size() > 0:
		var joy_id := Input.get_connected_joypads()[0]
		var axis_x := Input.get_joy_axis(joy_id, JOY_AXIS_LEFT_X)
		var axis_y := Input.get_joy_axis(joy_id, JOY_AXIS_LEFT_Y)
		if Vector2(axis_x, axis_y).length() > 0.18:
			direction = Vector3(axis_x, 0.0, axis_y)

	direction = direction.normalized()
	velocity.x = move_toward(velocity.x, direction.x * move_speed, acceleration * delta)
	velocity.z = move_toward(velocity.z, direction.z * move_speed, acceleration * delta)
	velocity.y = 0.0
	move_and_slide()
	global_position.x = clampf(global_position.x, -50.0, 50.0)
	global_position.z = clampf(global_position.z, -32.0, 32.0)
