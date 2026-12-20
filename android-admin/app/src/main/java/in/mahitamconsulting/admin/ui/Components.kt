package `in`.mahitamconsulting.admin.ui

import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import android.util.Base64
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ExposedDropdownMenuBox
import androidx.compose.material3.ExposedDropdownMenuDefaults
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.net.URL
import java.text.NumberFormat
import java.util.Locale

fun formatInr(amount: Long): String {
    if (amount <= 0) return "On Request / Sold"
    val fmt = NumberFormat.getNumberInstance(Locale("en", "IN"))
    return "₹${fmt.format(amount)}"
}

fun dialPhone(context: Context, phone: String) {
    val clean = phone.trim()
    if (clean.isBlank()) return
    context.startActivity(Intent(Intent.ACTION_DIAL, Uri.parse("tel:$clean")))
}

fun openWhatsApp(context: Context, phone: String, message: String) {
    val digits = phone.filter { it.isDigit() }
    if (digits.isBlank()) return
    val normalized = if (digits.length == 10) "91$digits" else digits
    val url = "https://wa.me/$normalized?text=${Uri.encode(message)}"
    context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
}

@Composable
fun StatusPill(label: String) {
    val color = when (label.lowercase()) {
        "available", "approved", "reviewed", "completed" -> StatusGreen
        "booked", "pending", "new", "admin notified", "seller notified" -> StatusAmber
        "sold", "rejected", "cancelled" -> StatusRed
        else -> StatusBlue
    }
    Box(
        modifier = Modifier
            .clip(RoundedCornerShape(999.dp))
            .background(color.copy(alpha = 0.16f))
            .border(1.dp, color.copy(alpha = 0.45f), RoundedCornerShape(999.dp))
            .padding(horizontal = 10.dp, vertical = 4.dp)
    ) {
        Text(
            text = label,
            color = color,
            fontSize = 11.sp,
            fontWeight = FontWeight.SemiBold
        )
    }
}

@Composable
fun VehicleImage(
    source: String,
    apiBaseUrl: String,
    contentDescription: String,
    modifier: Modifier = Modifier,
    onClick: (() -> Unit)? = null
) {
    var bitmap by remember(source) { mutableStateOf<Bitmap?>(null) }

    LaunchedEffect(source, apiBaseUrl) {
        if (source.isBlank()) {
            bitmap = null
            return@LaunchedEffect
        }
        bitmap = withContext(Dispatchers.IO) {
            runCatching {
                when {
                    source.startsWith("data:image") -> {
                        val b64 = source.substringAfter("base64,", "")
                        val bytes = Base64.decode(b64, Base64.DEFAULT)
                        BitmapFactory.decodeByteArray(bytes, 0, bytes.size)
                    }
                    source.startsWith("http://") || source.startsWith("https://") -> {
                        URL(source).openStream().use { BitmapFactory.decodeStream(it) }
                    }
                    source.startsWith("/") -> {
                        val siteOrigin = apiBaseUrl.removeSuffix("/api").trimEnd('/')
                        val full = if (siteOrigin.contains("consulting-d0pm.onrender.com")) {
                            "https://mahitamconsulting.in$source"
                        } else {
                            "$siteOrigin$source"
                        }
                        URL(full).openStream().use { BitmapFactory.decodeStream(it) }
                    }
                    else -> null
                }
            }.getOrNull()
        }
    }

    val clickableModifier = if (onClick != null) {
        modifier.clickable { onClick() }
    } else {
        modifier
    }

    if (bitmap != null) {
        Image(
            bitmap = bitmap!!.asImageBitmap(),
            contentDescription = contentDescription,
            contentScale = ContentScale.Crop,
            modifier = clickableModifier
        )
    } else {
        Box(
            modifier = clickableModifier.background(Navy900),
            contentAlignment = Alignment.Center
        ) {
            Text(
                text = if (source.isBlank()) "No Image" else "Loading photo...",
                color = TextMuted,
                fontSize = 12.sp
            )
        }
    }
}

@Composable
fun ImagePreviewDialog(
    title: String,
    source: String,
    apiBaseUrl: String,
    onDismiss: () -> Unit
) {
    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = Navy800,
        title = { Text(title, color = TextPrimary, fontSize = 16.sp, fontWeight = FontWeight.Bold) },
        text = {
            VehicleImage(
                source = source,
                apiBaseUrl = apiBaseUrl,
                contentDescription = title,
                modifier = Modifier
                    .fillMaxWidth()
                    .height(260.dp)
                    .clip(RoundedCornerShape(12.dp))
            )
        },
        confirmButton = {
            TextButton(onClick = onDismiss) {
                Text("Close", color = GoldLight)
            }
        }
    )
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun AddCarDialog(
    submitting: Boolean,
    onDismiss: () -> Unit,
    onSubmit: (
        name: String,
        brand: String,
        model: String,
        year: Int,
        fuelType: String,
        transmission: String,
        price: Long,
        mileage: Long,
        color: String,
        location: String,
        description: String,
        image: String
    ) -> Unit
) {
    var name by remember { mutableStateOf("") }
    var brand by remember { mutableStateOf("") }
    var model by remember { mutableStateOf("") }
    var year by remember { mutableStateOf("2022") }
    var fuelType by remember { mutableStateOf("Petrol") }
    var transmission by remember { mutableStateOf("Manual") }
    var price by remember { mutableStateOf("") }
    var mileage by remember { mutableStateOf("") }
    var color by remember { mutableStateOf("White") }
    var location by remember { mutableStateOf("Tiruppur") }
    var description by remember { mutableStateOf("") }
    var imageUrl by remember { mutableStateOf("") }
    var fuelExpanded by remember { mutableStateOf(false) }
    var transExpanded by remember { mutableStateOf(false) }

    val fuels = listOf("Petrol", "Diesel", "Electric", "Hybrid", "CNG")
    val transmissions = listOf("Manual", "Automatic")

    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = Navy800,
        title = {
            Text("Add New Car Listing", color = GoldLight, fontWeight = FontWeight.Bold)
        },
        text = {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                OutlinedTextField(
                    value = name,
                    onValueChange = { name = it },
                    label = { Text("Car Name * (e.g. Hyundai Creta SX)") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth()
                )
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedTextField(
                        value = brand,
                        onValueChange = { brand = it },
                        label = { Text("Brand *") },
                        singleLine = true,
                        modifier = Modifier.weight(1f)
                    )
                    OutlinedTextField(
                        value = model,
                        onValueChange = { model = it },
                        label = { Text("Model *") },
                        singleLine = true,
                        modifier = Modifier.weight(1f)
                    )
                }
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedTextField(
                        value = year,
                        onValueChange = { year = it.filter { ch -> ch.isDigit() } },
                        label = { Text("Year *") },
                        singleLine = true,
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                        modifier = Modifier.weight(1f)
                    )
                    OutlinedTextField(
                        value = price,
                        onValueChange = { price = it.filter { ch -> ch.isDigit() } },
                        label = { Text("Price (₹) *") },
                        singleLine = true,
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                        modifier = Modifier.weight(1f)
                    )
                }
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    ExposedDropdownMenuBox(
                        expanded = fuelExpanded,
                        onExpandedChange = { fuelExpanded = !fuelExpanded },
                        modifier = Modifier.weight(1f)
                    ) {
                        OutlinedTextField(
                            value = fuelType,
                            onValueChange = {},
                            readOnly = true,
                            label = { Text("Fuel") },
                            trailingIcon = { ExposedDropdownMenuDefaults.TrailingIcon(expanded = fuelExpanded) },
                            modifier = Modifier.menuAnchor()
                        )
                        ExposedDropdownMenu(
                            expanded = fuelExpanded,
                            onDismissRequest = { fuelExpanded = false }
                        ) {
                            fuels.forEach { item ->
                                DropdownMenuItem(
                                    text = { Text(item) },
                                    onClick = {
                                        fuelType = item
                                        fuelExpanded = false
                                    }
                                )
                            }
                        }
                    }

                    ExposedDropdownMenuBox(
                        expanded = transExpanded,
                        onExpandedChange = { transExpanded = !transExpanded },
                        modifier = Modifier.weight(1f)
                    ) {
                        OutlinedTextField(
                            value = transmission,
                            onValueChange = {},
                            readOnly = true,
                            label = { Text("Gear") },
                            trailingIcon = { ExposedDropdownMenuDefaults.TrailingIcon(expanded = transExpanded) },
                            modifier = Modifier.menuAnchor()
                        )
                        ExposedDropdownMenu(
                            expanded = transExpanded,
                            onDismissRequest = { transExpanded = false }
                        ) {
                            transmissions.forEach { item ->
                                DropdownMenuItem(
                                    text = { Text(item) },
                                    onClick = {
                                        transmission = item
                                        transExpanded = false
                                    }
                                )
                            }
                        }
                    }
                }
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedTextField(
                        value = mileage,
                        onValueChange = { mileage = it.filter { ch -> ch.isDigit() } },
                        label = { Text("KM Driven") },
                        singleLine = true,
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                        modifier = Modifier.weight(1f)
                    )
                    OutlinedTextField(
                        value = color,
                        onValueChange = { color = it },
                        label = { Text("Color") },
                        singleLine = true,
                        modifier = Modifier.weight(1f)
                    )
                }
                OutlinedTextField(
                    value = location,
                    onValueChange = { location = it },
                    label = { Text("Location (e.g. Tiruppur)") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth()
                )
                OutlinedTextField(
                    value = imageUrl,
                    onValueChange = { imageUrl = it },
                    label = { Text("Image URL (optional)") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth()
                )
                OutlinedTextField(
                    value = description,
                    onValueChange = { description = it },
                    label = { Text("Description / Notes") },
                    minLines = 2,
                    modifier = Modifier.fillMaxWidth()
                )
            }
        },
        confirmButton = {
            Button(
                enabled = !submitting &&
                    name.isNotBlank() &&
                    brand.isNotBlank() &&
                    model.isNotBlank() &&
                    year.isNotBlank() &&
                    price.isNotBlank(),
                onClick = {
                    onSubmit(
                        name,
                        brand,
                        model,
                        year.toIntOrNull() ?: 2022,
                        fuelType,
                        transmission,
                        price.toLongOrNull() ?: 0L,
                        mileage.toLongOrNull() ?: 0L,
                        color,
                        location,
                        description,
                        imageUrl
                    )
                },
                colors = ButtonDefaults.buttonColors(containerColor = GoldMain, contentColor = Navy950)
            ) {
                Text(if (submitting) "Adding..." else "Publish Car", fontWeight = FontWeight.Bold)
            }
        },
        dismissButton = {
            OutlinedButton(onClick = onDismiss) {
                Text("Cancel", color = TextPrimary)
            }
        }
    )
}
