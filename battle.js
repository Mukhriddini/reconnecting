let hero = {
  name: "Герой",
  health: 100,
  maxHealth: 100,
  attack: 15,
  defense: 2,
  potionUsed: false, // флаг, использовано ли зелье
};

let enemy = {
  name: "Орк",
  health: 80,
  attack: 12,
};

function getRandomDamage(baseAttack) {
  // диапазон урона: от baseAttack - 2 до baseAttack + 2
  let min = Math.max(1, baseAttack - 2);
  let max = baseAttack + 2;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function tryAttack(attacker, defender, isHero) {
  let baseAttack = isHero ? attacker.attack : defender.attack;
  let effectiveAttack = getRandomDamage(baseAttack);

  let missChance = 0.1; // 10%
  let critChance = 0.2; // 20%

  if (Math.random() < missChance) {
    console.log(`${attacker.name} промахнулся!`);
    return;
  }

  if (Math.random() < critChance) {
    effectiveAttack = Math.floor(effectiveAttack * 1.7);
    console.log(`${attacker.name} наносит критический удар!`);
  }

  effectiveAttack = Math.max(1, effectiveAttack - defender.defense);

  defender.health -= effectiveAttack;
  if (defender.health < 0) defender.health = 0;

  if (isHero) {
    console.log(`${attacker.name} атакует ${defender.name} и наносит ${effectiveAttack} урона.`);
    console.log(`${defender.name} осталось ${defender.health} HP.`);
  } else {
    console.log(`${defender.name} атакует ${attacker.name} и наносит ${effectiveAttack} урона.`);
    console.log(`${attacker.name} осталось ${attacker.health} HP.`);
  }
}

function heroDefend() {
  hero.defense += 3;
  console.log(`${hero.name} зажался и повышает защиту (+3).`);
}

function heroUsePotion() {
  if (hero.potionUsed) {
    console.log("Зелье уже использовано!");
    return false;
  }

  let heal = 30;
  hero.health = Math.min(hero.maxHealth, hero.health + heal);
  hero.potionUsed = true;

  console.log(`${hero.name} выпивает зелье и восстанавливает ${heal} HP.`);
  console.log(`${hero.name} сейчас: ${hero.health}/${hero.maxHealth} HP.`);
  return true;
}

function renderBattleStatus(hero, enemy) {
  function healthBar(hp, maxHp, length = 10) {
    let filled = Math.floor((hp / maxHp) * length);
    let bar = "[" + "|".repeat(filled) + ".".repeat(length - filled) + "]";
    return bar;
  }

  console.log(
    `${hero.name} HP: ${hero.health}/${hero.maxHealth} ` +
    healthBar(hero.health, hero.maxHealth) + " | " +
    `${enemy.name} HP: ${enemy.health} ` +
    healthBar(enemy.health, enemy.maxHealth)
  );
}

function startBattle() {
  console.log("БОЙ НАЧИНАЕТСЯ!");
  renderBattleStatus(hero, enemy);

  while (hero.health > 0 && enemy.health > 0) {
    console.log("\n---- ХОД ГЕРОЯ ----");

    renderBattleStatus(hero, enemy);

    let action = prompt(
      `${hero.name}, выберите действие:\n` +
      "1 - Атаковать\n2 - Защищаться\n3 - Выпить зелье (1 раз за бой)"
    );

    switch (action) {
      case "1":
        tryAttack(hero, enemy, true);
        break;
      case "2":
        heroDefend();
        break;
      case "3":
        heroUsePotion();
        break;
      default:
        console.log("Неверный выбор, герой атакует по умолчанию.");
        tryAttack(hero, enemy, true);
    }

    if (enemy.health <= 0) {
      alert("Победил " + hero.name + "!");
      console.log("Победил " + hero.name + "!");
      return;
    }

    console.log("\n---- ХОД ВРАГА ----");
    hero.defense -= 3;
    if (hero.defense < 0) hero.defense = 0;

    tryAttack(enemy, hero, false);

    if (hero.health <= 0) {
      alert("Победил " + enemy.name + "!");
      console.log("Победил " + enemy.name + "!");
      return;
    }
  }
}

// Запуск боя при загрузке страницы
startBattle();