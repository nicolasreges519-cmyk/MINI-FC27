extends Node3D

var score_home := 0
var score_away := 0
var player: CharacterBody3D
var ball: RigidBody3D
var hud_label: Label

func _ready() -> void:
	_build_lighting()
	_build_pitch()
	_build_goals()
	_build_player()
	_build_ball()
	_build_camera()
	_build_hud()

func _build_lighting() -> void:
	var environment := WorldEnvironment.new()
	var env := Environment.new()
	env.background_mode = Environment.BG_SKY
	env.sky = Sky.new()
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color("#b9c9dc")
	env.ambient_light_energy = 0.45
	environment.environment = env
	add_child(environment)

	var sun := DirectionalLight3D.new()
	sun.rotation_degrees = Vector3(-55.0, -25.0, 0.0)
	sun.light_energy = 1.2
	add_child(sun)

func _build_pitch() -> void:
	var field := MeshInstance3D.new()
	var box := BoxMesh.new()
	box.size = Vector3(105.0, 0.2, 68.0)
	field.mesh = box
	var grass := StandardMaterial3D.new()
	grass.albedo_color = Color("#247a3b")
	field.material_override = grass
	field.position.y = -0.12
	add_child(field)

	var pitch_body := StaticBody3D.new()
	pitch_body.position.y = -0.12
	var pitch_shape := BoxShape3D.new()
	pitch_shape.size = Vector3(105.0, 0.2, 68.0)
	var pitch_collision := CollisionShape3D.new()
	pitch_collision.shape = pitch_shape
	pitch_body.add_child(pitch_collision)
	add_child(pitch_body)

	_add_line(Vector3(0, 0.01, 0), Vector3(0.12, 0.03, 68), Color.WHITE)
	_add_line(Vector3(-52.5, 0.01, 0), Vector3(0.12, 0.03, 68), Color.WHITE)
	_add_line(Vector3(52.5, 0.01, 0), Vector3(0.12, 0.03, 68), Color.WHITE)
	_add_line(Vector3(0, 0.01, -34), Vector3(105, 0.03, 0.12), Color.WHITE)
	_add_line(Vector3(0, 0.01, 34), Vector3(105, 0.03, 0.12), Color.WHITE)
	_add_line(Vector3(-41.5, 0.02, 0), Vector3(0.12, 40.3, 0.03), Color.WHITE)
	_add_line(Vector3(41.5, 0.02, 0), Vector3(0.12, 40.3, 0.03), Color.WHITE)

	var center_circle := MeshInstance3D.new()
	var torus := TorusMesh.new()
	torus.inner_radius = 9.0
	torus.outer_radius = 9.15
	center_circle.mesh = torus
	center_circle.position.y = 0.04
	center_circle.rotation_degrees.x = 90
	center_circle.material_override = _white_material()
	add_child(center_circle)

func _add_line(pos: Vector3, size: Vector3, color: Color) -> void:
	var line := MeshInstance3D.new()
	var mesh := BoxMesh.new()
	mesh.size = size
	line.mesh = mesh
	line.position = pos
	var material := StandardMaterial3D.new()
	material.albedo_color = color
	line.material_override = material
	add_child(line)

func _white_material() -> StandardMaterial3D:
	var material := StandardMaterial3D.new()
	material.albedo_color = Color.WHITE
	return material

func _build_goals() -> void:
	for side in [-1.0, 1.0]:
		var goal := MeshInstance3D.new()
		var frame := BoxMesh.new()
		frame.size = Vector3(0.25, 2.5, 7.32)
		goal.mesh = frame
		goal.position = Vector3(side * 52.0, 1.25, 0)
		goal.material_override = _white_material()
		add_child(goal)

func _build_player() -> void:
	player = CharacterBody3D.new()
	player.set_script(load("res://scripts/player_controller.gd"))
	player.position = Vector3(-8, 0, 0)
	add_child(player)

func _build_ball() -> void:
	ball = RigidBody3D.new()
	ball.mass = 0.43
	ball.position = Vector3(0, 0.7, 0)
	var sphere := SphereMesh.new()
	sphere.radius = 0.22
	sphere.height = 0.44
	var mesh_instance := MeshInstance3D.new()
	mesh_instance.mesh = sphere
	var material := StandardMaterial3D.new()
	material.albedo_color = Color.WHITE
	mesh_instance.material_override = material
	ball.add_child(mesh_instance)
	var shape := SphereShape3D.new()
	shape.radius = 0.22
	var collision := CollisionShape3D.new()
	collision.shape = shape
	ball.add_child(collision)
	add_child(ball)

func _build_camera() -> void:
	var camera := Camera3D.new()
	camera.position = Vector3(0, 52, 42)
	camera.rotation_degrees = Vector3(-48, 0, 0)
	camera.current = true
	add_child(camera)

func _build_hud() -> void:
	var layer := CanvasLayer.new()
	add_child(layer)
	var panel := PanelContainer.new()
	panel.position = Vector2(20, 20)
	layer.add_child(panel)
	hud_label = Label.new()
	hud_label.text = "MINI FC27   0  ×  0   AMISTOSO\nWASD / SETAS: MOVER   E: PASSE   ESPAÇO: CHUTE   ESC: MENU"
	panel.add_child(hud_label)

func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_pressed("ui_cancel"):
		get_tree().change_scene_to_file("res://scenes/main_menu.tscn")
	elif event is InputEventKey and event.pressed and event.keycode == KEY_E:
		_kick_ball(8.0)
	elif event is InputEventKey and event.pressed and event.keycode == KEY_SPACE:
		_kick_ball(16.0)
	elif event is InputEventJoypadButton and event.pressed:
		if event.button_index == JOY_BUTTON_A:
			_kick_ball(8.0)
		elif event.button_index == JOY_BUTTON_B:
			_kick_ball(16.0)

func _kick_ball(power: float) -> void:
	if not is_instance_valid(ball) or not is_instance_valid(player):
		return
	var offset := ball.global_position - player.global_position
	if offset.length() <= 3.2:
		var direction := Vector3(offset.x, 0.18, offset.z).normalized()
		ball.apply_central_impulse(direction * power)

func _process(_delta: float) -> void:
	if is_instance_valid(player) and is_instance_valid(ball):
		var distance := player.global_position.distance_to(ball.global_position)
		if distance > 0.001 and distance < 2.2 and Input.is_key_pressed(KEY_E):
			ball.apply_central_force((player.global_position - ball.global_position).normalized() * 3.0)
